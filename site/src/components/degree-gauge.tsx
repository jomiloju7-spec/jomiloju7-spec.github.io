'use client';

import { useEffect, useState } from 'react';

const month = (value: string) => {
  const [y, m] = value.split('-').map(Number);
  return y * 12 + m - 1;
};

/** Fills between two dates. Starts at the build date, then moves to the visitor's. */
export function DegreeGauge({ start, end, builtAt }: { start: string; end: string; builtAt: number }) {
  const [now, setNow] = useState(builtAt);
  useEffect(() => setNow(Date.now()), []);
  useEffect(() => { window.dispatchEvent(new Event('pipe:measure')); }, [now]);

  const from = month(start);
  const to = month(end) + 1; // through the last month
  const today = new Date(now);
  const at = today.getUTCFullYear() * 12 + today.getUTCMonth() + today.getUTCDate() / 31;
  const place = (m: number) => Math.max(0, Math.min(1, (m - from) / (to - from)));
  const fill = place(at);
  const years: number[] = [];
  for (let y = Math.ceil(from / 12); y * 12 < to; y++) years.push(y);
  const label = today.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });

  return (
    <div className="gauge">
      <p className="gauge-today note" data-flip={fill > 0.6 || undefined} style={{ '--at': fill } as React.CSSProperties}>
        <span>{label}</span>
      </p>
      <div
        className="gauge-line"
        data-pipe="gauge"
        data-fill={fill.toFixed(4)}
        role="img"
        aria-label={`Degree ${Math.round(fill * 100)}% complete as of ${label}`}
      />
      <ol className="gauge-years note" aria-hidden="true">
        {years.map((y) => <li key={y} style={{ '--at': place(y * 12) } as React.CSSProperties}>{y}</li>)}
      </ol>
    </div>
  );
}
