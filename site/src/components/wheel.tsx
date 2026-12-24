'use client';

import { useState } from 'react';

const SPOKES = [90, 210, 330];

/** The valve wheel. Must be used inside an <svg>. */
export function Wheel({ cx, cy, r, label, onTurn }: { cx: number; cy: number; r: number; label: string; onTurn: () => void }) {
  const [turns, setTurns] = useState(0);
  const k = r / 74;
  const turn = () => {
    setTurns((t) => t + 1);
    onTurn();
  };
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g
        className="wheel"
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={turn}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          turn();
        }}
      >
        <circle r={r + 22 * k} fill="transparent" />
        <g className="wheel-turn" style={{ transform: `rotate(${turns * 240}deg)` }}>
          <circle r={r} fill="none" stroke="var(--ink)" strokeWidth={44 * k} />
          <circle r={r} fill="none" stroke="var(--valve)" strokeWidth={30 * k} />
          {SPOKES.map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d={`M0,0H${55 * k}`} stroke="var(--ink)" strokeWidth={26 * k} />
              <path d={`M0,0H${66 * k}`} stroke="var(--valve)" strokeWidth={15 * k} />
            </g>
          ))}
          <circle r={22 * k} fill="var(--valve)" stroke="var(--ink)" strokeWidth={6 * k} />
          <circle r={7 * k} fill="var(--ink)" />
        </g>
      </g>
    </g>
  );
}
