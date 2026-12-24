import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/recursive/full.css';
import './globals.css';
import { profile, siteUrl } from '@/data/content';

const share = { url: '/share.png', width: 1200, height: 630, alt: `${profile.name}, chemical engineering student at the University of Lagos` };
const title = `${profile.name}, chemical engineering student`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.description,
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: { type: 'website', url: siteUrl, title, description: profile.description, siteName: profile.name, images: [share] },
  twitter: { card: 'summary_large_image', title, description: profile.description, images: [share] },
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
