'use client';

import { hero } from '@/data/content';
import { Wheel } from './wheel';

const FLOW = {
  oluwa: ['M-700,240H90', 'M313,150V296Q313,330 347,330H408', 'M452,150V265A65,65 0 0 0 582,265V150', 'M639,150V300Q639,330 663,306L734,225L805,306Q829,330 829,300V150', 'M879,330V225A75,75 0 0 1 1029,225V330', 'M887,262H1021'],
  jomi: ['M183,424V554A50,50 0 0 1 83,554V538', 'M461,604V454Q461,424 483,446L527,516L571,446Q593,424 593,454V604', 'M650,424V604'],
  loju: ['M707,424V570Q707,604 741,604H802', 'M1170,424V554A50,50 0 0 1 1070,554V538', 'M1227,424V539A65,65 0 0 0 1357,539V424', 'M1292,604V667'],
};
// Flange centres: [x, y, upright?]
const FLANGES = {
  oluwa: [[36, 240, 1], [313, 150], [408, 330, 1], [452, 150], [582, 150], [639, 150], [829, 150], [879, 330], [1029, 330]],
  jomi: [[183, 424], [83, 538], [461, 604], [593, 604], [650, 424], [650, 604]],
  loju: [[707, 424], [802, 604, 1], [1170, 424], [1070, 538], [1227, 424], [1357, 424], [1292, 660], [1292, 680]],
};

type Part = keyof typeof FLOW;

function Letters({ part, delay }: { part: Part; delay: number }) {
  const d = FLOW[part];
  return (
    <>
      <g fill="none" strokeLinejoin="round">
        {d.map((p) => <path key={p} d={p} stroke="var(--ink)" strokeWidth="38" />)}
        {d.map((p) => <path key={p} d={p} stroke="#fff" strokeWidth="24" />)}
        {d.map((p, i) => (
          <path key={p} className="fill-in" d={p} pathLength={1} strokeDasharray="1 2" stroke="var(--pipe)" strokeWidth="26" style={{ animationDelay: `${0.1 + (delay + i) * 0.075}s` }} />
        ))}
      </g>
      {FLANGES[part].map(([x, y, upright]) => (
        <rect key={`${x},${y}`} x={x - (upright ? 6 : 25)} y={y - (upright ? 25 : 6)} width={upright ? 12 : 50} height={upright ? 50 : 12} fill="var(--ink)" />
      ))}
    </>
  );
}

const Pump = () => (
  <>
    <circle cx="173" cy="240" r="90" fill="var(--pipe)" stroke="var(--ink)" strokeWidth="8" />
    <path d="M139,188V292L231,240Z" fill="var(--mint)" stroke="var(--ink)" strokeWidth="6" strokeLinejoin="round" />
  </>
);

const Face = ({ id }: { id: string }) => (
  <>
    <circle cx="321" cy="514" r="90" fill="var(--pipe)" stroke="var(--ink)" strokeWidth="8" />
    <clipPath id={id}><circle cx="321" cy="514" r="72" /></clipPath>
    <image href="/portrait.jpg" x="146.7" y="316.6" width="319.5" height="426" clipPath={`url(#${id})`} />
    <circle cx="321" cy="514" r="72" fill="none" stroke="var(--ink)" strokeWidth="6" />
  </>
);

const open = () => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('experience')?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
};
const valve = <Wheel cx={934} cy={514} r={74} label="Turn the valve and go to experience" onTurn={open} />;

/** The name drawn in pipe: two lines on wide screens, three on phones. */
export function HeroName() {
  return (
    <>
      <svg className="name name-wide" viewBox="0 120 1440 570">
        <Letters part="oluwa" delay={0} />
        <Pump />
        <Letters part="jomi" delay={6} />
        <Face id="face-wide" />
        <Letters part="loju" delay={9} />
        <path d="M934,620V658H908" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
        <text className="hint" x="900" y="664" textAnchor="end">{hero.wheelHint}</text>
        {valve}
        <circle data-pipe="start" cx="1292" cy="667" r="1" fill="none" />
      </svg>
      <svg className="name name-tall" viewBox="40 120 1040 850">
        <Letters part="oluwa" delay={0} />
        <Pump />
        <g>
          <Letters part="jomi" delay={6} />
          <Face id="face-tall" />
        </g>
        <g transform="translate(-318 280)">
          <Letters part="loju" delay={9} />
          {valve}
          <circle data-pipe="start" cx="1292" cy="667" r="1" fill="none" />
        </g>
      </svg>
    </>
  );
}
