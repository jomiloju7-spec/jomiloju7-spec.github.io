import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/recursive/full.css';
import './globals.css';
import { profile, siteUrl } from '@/data/content';

const title = `${profile.name}, chemical engineering`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: { type: 'website', url: siteUrl, title, description: profile.description, siteName: profile.name },
  twitter: { card: 'summary', title, description: profile.description },
  icons: { icon: '/favicon.svg?v=2' },
};

export const viewport: Viewport = { themeColor: '#BDE5D8' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
