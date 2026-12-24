'use client';

import { useState } from 'react';
import { projects } from '@/data/content';
import { ProjectSection } from './sections';

const tools = [...new Set(projects.flatMap((p) => p.tech))];

export function ProjectList() {
  const [tool, setTool] = useState<string | null>(null);
  const shown = projects.filter((p) => !tool || p.tech.includes(tool));
  const option = (label: string, value: string | null) => (
    <button key={label} type="button" aria-pressed={tool === value} onClick={() => setTool(value)}>{label}</button>
  );
  return (
    <>
      <div className="wrap wrap-right filters" role="group" aria-label="Show projects built with">
        {option('Everything', null)}
        {tools.map((t) => option(t, t))}
      </div>
      {/* The pipe comes in from the right edge of the screen. */}
      <span className="page-start" data-pipe="start" />
      <div>
        {shown.map((p, i) => <ProjectSection key={p.slug} project={p} index={i} ground={(shown.length - i) % 2 ? 'pale' : 'sky'} />)}
      </div>
    </>
  );
}
