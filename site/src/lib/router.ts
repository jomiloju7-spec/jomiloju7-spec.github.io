// Works out where the pipe goes.
//
// Elements mark what the pipe must meet with data-pipe (in page order):
//   start     the pipe begins at this element's centre
//   lane      this section needs the pipe in the data-side gutter
//   drop      enter at the top, leave at the bottom (the filter)
//   row       pass through every [data-slot] child, one line per visual row
//   manifold  a riser with one branch per [data-tap]
//   port      enter at the side, leave at the bottom (the porthole)
//   gauge     a branch filled up to data-fill
//   valve     go to this element's centre and continue down
//   end       stop at this element's top edge
//
// Everything is measured after layout, so nothing here knows about content.

export type Branch = { d: string; fill: string; x: number; y: number; wide: boolean; delay: number };
export type Flange = { x: number; y: number; across: boolean };
export type Route = {
  width: number;
  height: number;
  size: number;
  main: string;
  branches: Branch[];
  flanges: Flange[];
  caps: { x: number; y: number }[];
};

type Pt = [number, number];
type Node = { x: number; y: number; c?: [Pt, Pt] };
type Box = { left: number; right: number; top: number; bottom: number; w: number; h: number; cx: number; cy: number };

/** Every in-line drawing is 520 units wide and has the pipe at this height. */
export const ART_WIDTH = 520;
export const ART_LINE = 150;

/** Curved drawings, left to right: a start point, then cubic segments. */
export const CURVES: Record<string, Pt[]> = {
  pen: [[0, 225], [40, 225], [90, 225], [150, 225], [270, 225], [290, 45], [400, 45], [465, 45], [455, 150], [520, 150]],
  step: [[66, 350], [130, 200], [240, 150], [480, 150]],
};

const near = (a: number, b: number) => Math.abs(a - b) < 0.75;
const n1 = (v: number) => Math.round(v * 10) / 10;

function toPath(raw: Node[], radius: number) {
  // Drop repeats and points in the middle of a straight run.
  const pts: Node[] = [];
  for (const p of raw) {
    const last = pts[pts.length - 1];
    if (last && !p.c && near(last.x, p.x) && near(last.y, p.y)) continue;
    const prev = pts[pts.length - 2];
    if (last && prev && !p.c && !last.c) {
      const vertical = near(prev.x, last.x) && near(last.x, p.x);
      const level = near(prev.y, last.y) && near(last.y, p.y);
      if (vertical || level) pts.pop();
    }
    pts.push(p);
  }
  let d = `M${n1(pts[0].x)},${n1(pts[0].y)}`;
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i];
    const next = pts[i + 1];
    if (p.c) {
      d += `C${p.c.map((q) => `${n1(q[0])},${n1(q[1])}`).join(' ')} ${n1(p.x)},${n1(p.y)}`;
      continue;
    }
    const prev = pts[i - 1];
    if (!next || next.c) {
      d += `L${n1(p.x)},${n1(p.y)}`;
      continue;
    }
    const a = Math.hypot(p.x - prev.x, p.y - prev.y);
    const b = Math.hypot(next.x - p.x, next.y - p.y);
    const r = Math.min(radius, a / 2, b / 2);
    const from = [p.x + ((prev.x - p.x) / a) * r, p.y + ((prev.y - p.y) / a) * r];
    const to = [p.x + ((next.x - p.x) / b) * r, p.y + ((next.y - p.y) / b) * r];
    d += `L${n1(from[0])},${n1(from[1])}Q${n1(p.x)},${n1(p.y)} ${n1(to[0])},${n1(to[1])}`;
  }
  return { d, pts };
}

export function routePipe(root: HTMLElement, desktop: boolean): Route | null {
  const origin = root.getBoundingClientRect();
  const width = root.clientWidth;
  const height = root.offsetHeight;
  const box = (el: Element): Box => {
    const r = el.getBoundingClientRect();
    const left = r.left - origin.left;
    const top = r.top - origin.top;
    return { left, top, right: left + r.width, bottom: top + r.height, w: r.width, h: r.height, cx: left + r.width / 2, cy: top + r.height / 2 };
  };
  const all = [...root.querySelectorAll<HTMLElement>('[data-pipe]')].filter((el) => el.getClientRects().length > 0);
  const first = all.find((el) => el.dataset.pipe === 'start');
  if (!first) return null;

  const u = Math.min(width, 1440) / 1440;
  const size = desktop ? 38 * u : 22;
  const edge = (width - Math.min(width, 1440)) / 2;
  const laneX = desktop ? { left: edge + 100 * u, right: width - edge - 100 * u } : { left: 32, right: width - 32 };
  // Crossings sit this far above a section's top edge, in the padding of the one before.
  const gap = desktop ? 62 * u : 40;

  const s = box(first);
  const nodes: Node[] = [{ x: s.cx, y: s.cy }];
  const branches: Branch[] = [];
  const flanges: Flange[] = [];
  const caps: { x: number; y: number }[] = [];
  const stubs: number[] = [];

  const at = () => nodes[nodes.length - 1];
  const go = (x: number, y: number) => nodes.push({ x, y });
  const down = (y: number) => go(at().x, y);
  const across = (x: number, y: number) => {
    if (near(at().x, x)) return;
    down(y);
    go(x, y);
  };
  const above = (el: Element) => box(el.closest('section, footer') ?? el).top - gap;
  const curve = (pts: Pt[]) => {
    go(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i += 3) nodes.push({ x: pts[i + 2][0], y: pts[i + 2][1], c: [pts[i], pts[i + 1]] });
  };
  const branch = (x: number, y: number, x2: number, y2: number, o: { wide?: boolean; fill?: number; delay?: number; flange?: boolean } = {}) => {
    const f = o.fill ?? 1;
    branches.push({
      d: `M${n1(x)},${n1(y)}L${n1(x2)},${n1(y2)}`,
      fill: `M${n1(x)},${n1(y)}L${n1(x + (x2 - x) * f)},${n1(y + (y2 - y) * f)}`,
      x,
      y,
      wide: o.wide ?? false,
      delay: o.delay ?? 0,
    });
    if (o.flange !== false) flanges.push({ x: x2 - size * 0.12, y: y2, across: true });
    stubs.push(y);
  };
  const lineOf = (el: HTMLElement) => {
    const b = box(el);
    const kind = el.dataset.slot;
    if (kind === 'tag') return desktop ? b.top : b.cy;
    if (kind === 'window') return b.cy;
    return b.top + ART_LINE * (b.w / ART_WIDTH);
  };
  const curveOf = (el: HTMLElement): Pt[] | null => {
    const pts = CURVES[el.dataset.slot ?? ''];
    if (!pts) return null;
    const b = box(el);
    const k = b.w / ART_WIDTH;
    return pts.map(([x, y]) => [b.left + x * k, b.top + y * k]);
  };

  const row = (slots: HTMLElement[], ltrOnly: boolean, crossY: number) => {
    let side: 'left' | 'right' = ltrOnly || at().x < width / 2 ? 'left' : 'right';
    const order = [...slots].sort((a, b) => box(a).left - box(b).left);
    if (side === 'right') order.reverse();
    const lead = order[0];
    // Straight down into the first drawing when it can take it from above.
    const direct = !ltrOnly && ['camera', 'plain'].includes(lead.dataset.slot ?? '') && !near(at().x, laneX[side]);
    if (!direct) across(laneX[side], crossY);
    for (const el of order) {
      const pts = curveOf(el);
      if (pts) {
        const path = side === 'left' ? pts : [...pts].reverse();
        down(el === lead ? path[0][1] : at().y);
        curve(path);
      } else if (el === lead) down(lineOf(el));
    }
    side = side === 'left' ? 'right' : 'left';
    go(laneX[side], at().y);
  };

  for (const el of all) {
    const b = box(el);
    const kind = el.dataset.pipe;
    if (kind === 'start') {
      if (!desktop && !near(at().x, laneX.left)) across(laneX.left, b.bottom + 26);
    } else if (kind === 'lane') {
      if (desktop) across(laneX[el.dataset.side as 'left' | 'right'], above(el));
    } else if (kind === 'drop') {
      const x = at().x;
      const inside = desktop && x > b.left + b.w * 0.55 && x < b.right - b.w * 0.08;
      const inlet = inside ? x : b.left + b.w * 0.85;
      across(inlet, above(el));
      flanges.push({ x: inlet, y: b.top, across: false });
      across(b.cx, b.top + b.h * 0.25);
      down(b.bottom);
      if (!desktop) across(laneX.left, b.bottom + 34);
    } else if (kind === 'row') {
      const slots = [...el.querySelectorAll<HTMLElement>('[data-slot]')];
      if (!desktop) {
        for (const slot of slots) {
          const sb = box(slot);
          const y = lineOf(slot);
          const pts = curveOf(slot);
          if (pts || slot.dataset.slot === 'venturi') {
            // Out through the drawing, then back to the gutter underneath it.
            down(pts ? pts[0][1] : y);
            if (pts) curve(pts);
            go(laneX.right, at().y);
            down(sb.bottom + 30);
            go(laneX.left, at().y);
          } else {
            const inner = slot.querySelector('[data-body]');
            // The plain gauge sits on its stub; everything else is fed from the side.
            const end = inner ? (slot.dataset.slot === 'plain' ? box(inner).right : box(inner).left) : sb.left;
            branch(laneX.left, y, end, y, { flange: slot.dataset.slot !== 'window' });
          }
        }
        continue;
      }
      const rows: HTMLElement[][] = [];
      for (const slot of slots) {
        const last = rows[rows.length - 1];
        if (last && Math.abs(box(last[0]).top - box(slot).top) < 4) last.push(slot);
        else rows.push([slot]);
      }
      // A second row in the same section turns just above itself, not above the section.
      rows.forEach((r, i) => row(r, el.dataset.dir === 'ltr', i === 0 && at().y <= above(el) + 1 ? above(el) : box(r[0]).top - gap));
    } else if (kind === 'manifold') {
      const taps = [...el.querySelectorAll('[data-tap]')].map(box);
      if (!desktop) taps.forEach((t) => branch(laneX.left, t.cy, t.left - 14, t.cy));
      else if (taps.length) {
        const x = box(el.querySelector('[data-riser]')!).cx;
        const foot = box(el.closest('section')!).bottom - gap;
        branch(x, foot, x, taps[0].cy, { wide: true, flange: false });
        flanges.push({ x, y: foot - size * 1.2, across: false });
        caps.push({ x, y: taps[0].cy });
        taps.forEach((t) => branch(x, t.cy, t.left - 26 * u, t.cy, { delay: 0.6 * ((foot - t.cy) / (foot - taps[0].cy)) }));
      }
    } else if (kind === 'port') {
      if (desktop) {
        across(laneX.left, above(el));
        down(b.cy);
        go(b.cx, b.cy);
        down(b.bottom);
        flanges.push({ x: b.cx, y: b.bottom, across: false });
      } else branch(laneX.left, b.cy, b.left + 4, b.cy, { flange: false });
    } else if (kind === 'gauge') {
      const x = at().x;
      const fill = Number(el.dataset.fill ?? 1);
      branch(x, b.cy, b.right, b.cy, { wide: true, fill: (b.left + b.w * fill - x) / (b.right - x) });
      flanges.push({ x: b.left, y: b.cy, across: true });
    } else if (kind === 'valve') {
      across(b.cx, above(el));
      down(b.cy);
    } else if (kind === 'end') {
      down(b.top + 20);
    }
  }

  const { d, pts } = toPath(nodes, desktop ? 50 * u : 26);

  // A pair of flanges halfway along each long vertical run.
  const long = desktop ? 320 * u : 260;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const p = pts[i];
    if (p.c || !near(a.x, p.x) || p.y - a.y < long) continue;
    const y = (a.y + p.y) / 2;
    if (stubs.some((v) => Math.abs(v - y) < size * 2.4)) continue;
    const lane = near(p.x, laneX.left) || near(p.x, laneX.right);
    if (!lane && !desktop) continue;
    flanges.push({ x: p.x, y: y - size * 0.26, across: false }, { x: p.x, y: y + size * 0.26, across: false });
  }

  return { width, height, size, main: d, branches, flanges, caps };
}
