import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/header';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="page">
      <main className="lost mint">
        <Header />
        <div className="wrap lost-body">
          <svg viewBox="0 0 1312 230" aria-hidden="true">
            {[['var(--ink)', '38'], ['var(--pipe)', '26']].map(([stroke, w]) => (
              <path key={w} d="M-900,60H480Q530,60 530,110V120M1312,60H830Q780,60 780,110V120M1300,60H2300" fill="none" stroke={stroke} strokeWidth={w} />
            ))}
            <rect x="505" y="114" width="50" height="12" fill="var(--ink)" />
            <rect x="755" y="114" width="50" height="12" fill="var(--ink)" />
            <path d="M530,146Q548,172 530,184Q512,172 530,146Z" fill="var(--pipe)" stroke="var(--ink)" strokeWidth="5" />
          </svg>
          <h1>This line isn’t connected</h1>
          <p>There is no page at this address. It may have moved, or the link may have a typo.</p>
          <p><Link className="button button-ink" href="/">Back to the main line</Link></p>
        </div>
      </main>
    </div>
  );
}
