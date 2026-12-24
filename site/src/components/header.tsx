'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { nav, profile } from '@/data/content';

export function Header() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header wrap">
      <Link href="/" className="brand">{profile.name}</Link>
      <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="menu" className="menu" data-open={open || undefined} aria-label="Main">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>
        ))}
        <a className="button button-valve" href={`mailto:${profile.email}`}>Email me</a>
      </nav>
    </header>
  );
}
