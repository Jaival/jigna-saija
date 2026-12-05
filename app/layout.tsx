import Footer from '@/components/footer';
import Navbar from '@/components/navBar';
import { Providers } from '@/components/provider';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { ThemeColorSync } from '@/components/ThemeColorSync';
import { Analytics } from '@vercel/analytics/next';
import { Metadata, Viewport } from 'next';
import { Archivo, Inter } from 'next/font/google';
import React, { ViewTransition } from 'react';
import './globals.css';

// Headings and the logo. Variable, with the width axis so the logo can use a
// condensed cut of the same family.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});

const inter = Inter({
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jignasaija.vercel.app'),
  title: {
    template: '%s | Jigna Saija',
    default: 'Jigna Saija | Architect & Interior Designer',
  },
  description:
    'Jigna Saija is an architect and interior designer in Ahmedabad. Homes, offices and interiors, from first layout to handover.',
  keywords: [
    'architect',
    'interior designer',
    'Ahmedabad',
    'residential architecture',
    'office interiors',
  ],
  creator: 'Jigna Saija',
  openGraph: {
    url: 'https://jignasaija.vercel.app/',
    type: 'website',
    locale: 'en_US',
    title: 'Jigna Saija | Architect & Interior Designer',
    description:
      'Architect and interior designer in Ahmedabad. Homes, offices and interiors, from first layout to handover.',
    siteName: 'Jigna Saija Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jigna Saija | Architect & Interior Designer',
    description:
      'Architect and interior designer in Ahmedabad. Homes, offices and interiors, from first layout to handover.',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eeedea' },
    { media: '(prefers-color-scheme: dark)', color: '#141516' },
  ],
  colorScheme: 'light dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // next-themes sets the theme class and color-scheme on <html> before React
    // hydrates. This silences that one expected difference; it applies to this
    // element only, not to anything inside it.
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col antialiased">
        <Providers>
          <ThemeColorSync />
          <RevealOnScroll />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:px-4 focus:py-3 focus:bg-ink focus:text-bg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {/* Cross-fades the page content on navigation. */}
            <ViewTransition default="page">{children}</ViewTransition>
          </main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
