// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

'use client';

import Image from 'next/image';
import { useSyncExternalStore } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

const PREFS_EVENT = 'palma-ui-prefs-change';

function subscribeUiPrefs(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handler = () => onStoreChange();
  window.addEventListener(PREFS_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(PREFS_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

function getThemeSnapshot(): 'dark' | 'light' {
  if (typeof document === 'undefined') {
    return 'dark';
  }
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function getElderSnapshot(): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  return document.documentElement.dataset.elder === 'true';
}

export default function SiteHeader() {
  const theme = useSyncExternalStore(subscribeUiPrefs, getThemeSnapshot, () => 'dark');
  const elder = useSyncExternalStore(subscribeUiPrefs, getElderSnapshot, () => false);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem('palma-theme', next);
    } catch {
      // Ignore private-mode storage denials.
    }
    window.dispatchEvent(new Event(PREFS_EVENT));
  }

  function toggleElder() {
    const next = !elder;
    document.documentElement.dataset.elder = String(next);
    try {
      window.localStorage.setItem('palma-elder', String(next));
    } catch {
      // Ignore private-mode storage denials.
    }
    window.dispatchEvent(new Event(PREFS_EVENT));
  }

  return (
    <header className="site-header">
      <div className="palma-container header-inner">
        <a className="brand" href="#top" aria-label="Palma Home">
          <Image
            className="palma-logo-slot rounded-md"
            src="/brand/palma-logo.svg"
            width={32}
            height={32}
            alt="Palma Courtyard Emblem"
            priority
          />
          <span className="text-base tracking-tight">{SITE_CONFIG.name}</span>
          <span className="brand-native text-sm" lang="ml">
            · {SITE_CONFIG.nativeMalayalam}
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#pillars">Family Tree</a>
          <a href="#preview">Oral History</a>
          <a href="#privacy">Privacy Charter</a>
          <a href="#platforms">Platforms</a>
        </nav>

        <div className="header-actions">
          <button
            id="elder-toggle"
            type="button"
            className={`btn ${elder ? 'btn-active' : 'btn-secondary'}`}
            aria-pressed={elder}
            onClick={toggleElder}
          >
            {elder ? 'Elder 1.35x ON' : 'Elder 1.35x'}
          </button>
          <button
            id="theme-toggle"
            type="button"
            className="btn btn-secondary"
            aria-label="Toggle Dark and Light theme"
            onClick={toggleTheme}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <a className="btn btn-primary hidden sm:inline-flex" href="#platforms">
            Explore Palma
          </a>
        </div>
      </div>
    </header>
  );
}
