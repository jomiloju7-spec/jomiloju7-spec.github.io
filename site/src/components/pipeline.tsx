'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { routePipe, type Route } from '@/lib/router';

const clamp = (v: number) => Math.max(0, Math.min(1, v));

/** Wraps a page, measures it and draws the pipe behind its content. */
export function Pipeline({ children }: { children: ReactNode }) {
  const page = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const level = useRef(0);
  const [route, setRoute] = useState<Route | null>(null);

  const measure = useCallback(() => {
    if (!page.current) return;
    const next = routePipe(page.current, window.matchMedia('(min-width: 860px)').matches);
    setRoute((old) => (JSON.stringify(old) === JSON.stringify(next) ? old : next));
  }, []);

  useLayoutEffect(() => {
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(page.current!);
    // Changes that move markers without resizing the page announce themselves.
    window.addEventListener('pipe:measure', measure);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      watch.disconnect();
      window.removeEventListener('pipe:measure', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  // Tags swing and turbines spin once, the first time they are seen.
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-seen', '');
          seen.unobserve(e.target);
        }),
      { threshold: 0.35 },
    );
    page.current!.querySelectorAll('[data-slot="tag"], [data-spin]').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  // The line fills with scroll. The loop stops as soon as the level settles.
  useEffect(() => {
    const main = svg.current?.querySelector<SVGPathElement>('.main');
    if (!route || !main) return;
    const taps = [...svg.current!.querySelectorAll<SVGPathElement>('.tap')];
    const total = main.getTotalLength();
    const table: { top: number; len: number }[] = [];
    const reached = route.branches.map(() => ({ gap: Infinity, len: 0 }));
    let top = 0;
    for (let len = 0; len <= total; len += 8) {
      const p = main.getPointAtLength(len);
      top = Math.max(top, p.y);
      table.push({ top, len });
      route.branches.forEach((b, i) => {
        const gap = Math.hypot(b.x - p.x, b.y - p.y);
        if (gap < reached[i].gap) reached[i] = { gap, len };
      });
    }
    const reach = (y: number) => {
      let a = 0;
      let b = table.length;
      while (a < b) {
        const c = (a + b) >> 1;
        if (table[c].top <= y) a = c + 1;
        else b = c;
      }
      return a === table.length ? total : a ? table[a - 1].len : 0;
    };
    const draw = () => {
      const p = clamp(level.current / total);
      main.style.strokeDashoffset = String(1 - p);
      main.style.visibility = p > 0.0005 ? 'visible' : 'hidden';
      // Children of a riser start off the main line, so they follow its branch.
      let parent = 0;
      taps.forEach((el, i) => {
        const len = reached[i].gap < route.size ? reached[i].len : parent;
        if (route.branches[i].wide) parent = len;
        if (level.current >= len - 8) el.setAttribute('data-on', '');
      });
    };

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const view = window.innerHeight;
      const max = document.documentElement.scrollHeight - view;
      const front = window.scrollY + view * (0.62 + 0.38 * (max > 0 ? window.scrollY / max : 1));
      // Let the name fill first.
      const waiting = now < 1200;
      const goal = still.matches ? total : waiting ? 0 : reach(front);
      const left = goal - level.current;
      const done = still.matches || Math.abs(left) < 0.5;
      level.current = done ? goal : level.current + left * (1 - Math.exp(-dt * 9));
      draw();
      frame = done && !waiting ? 0 : requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    level.current = Math.min(level.current, total);
    draw();
    start();
    window.addEventListener('scroll', start, { passive: true });
    still.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', start);
      still.removeEventListener('change', start);
    };
  }, [route]);

  const w = route?.size ?? 0;
  const wall = Math.max(3.5, w * 0.158); // thickness of the ink outline
  const thin = w * 0.64;
  const long = w * 1.32;
  const short = w * 0.32;

  return (
    <div className="page" ref={page}>
      {route && (
        <svg ref={svg} className="pipe" width={route.width} height={route.height} aria-hidden="true">
          <g stroke="var(--ink)">
            <path d={route.main} strokeWidth={w} />
            {route.branches.map((b, i) => <path key={i} d={b.d} strokeWidth={b.wide ? w : thin} />)}
          </g>
          <g stroke="#fff">
            <path d={route.main} strokeWidth={w - 2 * wall} />
            {route.branches.map((b, i) => <path key={i} d={b.d} strokeWidth={(b.wide ? w : thin) - 2 * wall} />)}
          </g>
          <g stroke="var(--pipe)">
            <path className="main" d={route.main} pathLength={1} strokeDasharray="1 2" strokeWidth={w - 2 * wall + 1} />
            {route.branches.map((b, i) => (
              <path
                key={i}
                className="tap"
                d={b.fill}
                pathLength={1}
                strokeDasharray="1 2"
                strokeWidth={(b.wide ? w : thin) - 2 * wall + 1}
                style={{ transitionDelay: `${b.delay}s` }}
              />
            ))}
          </g>
          <g fill="var(--ink)">
            {route.flanges.map((f, i) => {
              const fw = f.across ? short : long;
              const fh = f.across ? long : short;
              return <rect key={i} x={f.x - fw / 2} y={f.y - fh / 2} width={fw} height={fh} />;
            })}
          </g>
          {route.caps.map((c, i) => (
            <circle key={i} cx={c.x} cy={c.y} r={w * 0.68} fill="var(--pipe)" stroke="var(--ink)" strokeWidth={wall} />
          ))}
        </svg>
      )}
      {children}
    </div>
  );
}
