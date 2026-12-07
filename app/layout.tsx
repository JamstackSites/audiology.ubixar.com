import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import '@fontsource-variable/fraunces/full.css';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import '@fontsource-variable/atkinson-hyperlegible-mono';
import './tailwind.input.css';

const image = { url: site.url ? `${site.url}/og.png` : asset('/og.png'), width: 1200, height: 630, alt: 'Audiogram paper, padded headphones and teal sound ripples' };
export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: { type: 'website', siteName: site.name, title: site.name, description: site.description, images: [image] },
  twitter: { card: 'summary_large_image', images: [image.url] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en-AU" suppressHydrationWarning>
    <head><ThemeScript/></head>
    <body><ThemeProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader/><main id="main" tabIndex={-1}>{children}</main><SiteFooter/>
    </ThemeProvider></body>
  </html>;
}
