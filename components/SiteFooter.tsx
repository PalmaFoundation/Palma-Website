// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

import { SITE_CONFIG } from '@/lib/site-config';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="palma-container flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0">
          <strong className="font-semibold text-[var(--text)]">{SITE_CONFIG.name}</strong> (
          <code>{SITE_CONFIG.applicationId}</code>) · {SITE_CONFIG.tagline}
        </p>
        <p className="mono-meta m-0">
          100% Local-First · Apache-2.0 OSS Client · NSA CNSA 2.0 Security Standard ·{' '}
          {SITE_CONFIG.organization}
        </p>
      </div>
    </footer>
  );
}
