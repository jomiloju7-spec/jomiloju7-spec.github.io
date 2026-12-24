'use client';

import { profile } from '@/data/content';
import { Wheel } from './wheel';

export function ContactValve() {
  return (
    <svg className="contact-valve" viewBox="-50 -150 500 300">
      <g fill="#fff" stroke="#fff">
        <path d="M-40,-50L40,50H-40L40,-50Z" strokeWidth="6" strokeLinejoin="round" />
        <path d="M0,0H195" strokeWidth="14" />
        <rect x="-38" y="136" width="76" height="12" stroke="none" />
      </g>
      <circle data-pipe="valve" r="1" fill="none" />
      <Wheel cx={300} cy={0} r={106} label="Turn the valve to email me" onTurn={() => { window.location.href = `mailto:${profile.email}`; }} />
    </svg>
  );
}
