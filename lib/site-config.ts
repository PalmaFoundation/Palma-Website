// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

const DEFAULT_SITE_URL = 'https://dev.palma.innvt.in';
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function resolveSiteUrl(): string {
  if (!rawSiteUrl) {
    return DEFAULT_SITE_URL;
  }
  try {
    return new URL(rawSiteUrl).toString().replace(/\/$/, '');
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();

export const IS_PREVIEW_HOST = (() => {
  try {
    const { hostname } = new URL(SITE_URL);
    return hostname.startsWith('dev.') || hostname === 'localhost' || hostname === '127.0.0.1';
  } catch {
    return false;
  }
})();

export const SITE_CONFIG = {
  name: 'Palma',
  nativeMalayalam: 'പാൽമ',
  nativeUrdu: 'پالما',
  tagline: 'Connecting Generations. Uniting Families.',
  applicationId: 'com.palma.app',
  snapName: 'palma',
  organization: 'PalmaFoundation · Innvt',
  description:
    'Palma (പാൽമ) — Connecting Generations. Uniting Families. Local-first, privacy-sovereign multi-generational family tree, offline oral history studio, and family gatherings platform.',
} as const;
