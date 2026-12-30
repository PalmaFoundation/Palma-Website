// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { IS_PREVIEW_HOST, SITE_CONFIG, SITE_URL } from '@/lib/site-config';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.name} · ${SITE_CONFIG.tagline}`,
    template: `%s · ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  alternates: {
    canonical: SITE_URL,
  },
  robots: IS_PREVIEW_HOST ? { index: false, follow: false } : { index: true, follow: true },
  icons: {
    icon: [{ url: '/brand/palma-logo.svg', type: 'image/svg+xml' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: `${SITE_CONFIG.name} · ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    type: 'website',
    locale: 'en_US',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#100B0C' },
    { media: '(prefers-color-scheme: light)', color: '#FAF7F5' },
  ],
};

const themeInitScript = `(function(){try{var p=new URLSearchParams(window.location.search).get('theme');if(p==='light'||p==='dark'){document.documentElement.dataset.theme=p;}else{var s=window.localStorage.getItem('palma-theme');if(s==='light'||s==='dark'){document.documentElement.dataset.theme=s;}else{var l=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.dataset.theme=l?'light':'dark';}}if(window.localStorage.getItem('palma-elder')==='true'){document.documentElement.dataset.elder='true';}}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="heritage-stripe" aria-hidden="true">
          <span className="stripe-maroon" />
          <span className="stripe-brass" />
          <span className="stripe-teal" />
        </div>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
