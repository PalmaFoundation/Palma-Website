// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

'use client';

import { useState } from 'react';
import {
  LANGUAGE_OPTIONS,
  SHOWCASE_PREVIEWS,
  type PreviewLanguage,
  type PreviewMode,
} from '@/lib/showcase-content';

export default function ShowcasePreview() {
  const [mode, setMode] = useState<PreviewMode>('kinship');
  const [lang, setLang] = useState<PreviewLanguage>('ml');

  const entry = SHOWCASE_PREVIEWS[mode][lang];

  return (
    <div className="glass-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Showcase Preview Mode">
          <button
            type="button"
            role="tab"
            data-mode="kinship"
            aria-selected={mode === 'kinship'}
            className={`chip-btn ${mode === 'kinship' ? 'chip-btn-active' : ''}`}
            onClick={() => setMode('kinship')}
          >
            Kinship Path Resolver
          </button>
          <button
            type="button"
            role="tab"
            data-mode="oral"
            aria-selected={mode === 'oral'}
            className={`chip-btn ${mode === 'oral' ? 'chip-btn-active' : ''}`}
            onClick={() => setMode('oral')}
          >
            Oral History Studio
          </button>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Showcase Preview Language">
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              data-lang={option.code}
              aria-pressed={lang === option.code}
              className={`chip-btn ${lang === option.code ? 'chip-btn-active' : ''}`}
              onClick={() => setLang(option.code)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div id="preview-stage" className="preview-stage" dir={entry.dir} lang={entry.langAttr}>
        <p className="eyebrow eyebrow-brass">{entry.eyebrow}</p>
        <h3 className="mb-2 text-xl font-semibold tracking-tight">{entry.title}</h3>
        <p className="mb-4 text-[var(--text-secondary)]">{entry.body}</p>
        <p className="mono-meta m-0">
          Showcase Illustration · Optional E2EE Sync: OFF by Default · Living Minors Protected [U] ·
          Zero Biometric Faces
        </p>
      </div>
    </div>
  );
}
