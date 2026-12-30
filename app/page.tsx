// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

import ShowcasePreview from '@/components/ShowcasePreview';
import { CORE_PILLARS, PLATFORM_TARGETS, TRUST_RINGS } from '@/lib/showcase-content';
import { SITE_CONFIG } from '@/lib/site-config';

export default function HomePage() {
  return (
    <div id="top" className="pb-12">
      {/* Hero */}
      <section className="palma-container py-14 text-center sm:py-20">
        <div className="mb-5 flex flex-wrap justify-center gap-2.5">
          <span className="badge badge-verified">100% LOCAL-FIRST · AES-256 VAULT</span>
          <span className="badge badge-maroon">LIVING-RELATIVE CONSENT · MEMKERNEL U &gt; T &gt; A</span>
          <span className="badge badge-brass">22 INDIAN LANGUAGES + GEDCOM 7.0</span>
        </div>

        <h1 className="mx-auto mb-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Connecting Generations.
          <br />
          Uniting Families.
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg">
          Palma is a deeply private, local-first digital ancestral courtyard — mapping
          multi-generational Indian &amp; global lineages, preserving grandparents’ voices across
          22 Scheduled languages, and keeping extended families united on your own devices.
        </p>

        <div className="flex flex-wrap justify-center gap-3.5">
          <a className="btn btn-primary btn-lg" href="#platforms">
            Explore Native Desktop &amp; Mobile Releases
          </a>
          <a className="btn btn-secondary btn-lg" href="#privacy">
            Read Living-Relative Privacy Charter →
          </a>
        </div>
      </section>

      {/* Three Core Pillars */}
      <section
        id="pillars"
        className="palma-container mb-8 grid gap-5 md:grid-cols-3"
        aria-label="Three Core Pillars"
      >
        {CORE_PILLARS.map((pillar) => (
          <article key={pillar.id} className={`glass-card card-${pillar.tone}`}>
            <p className={`eyebrow eyebrow-${pillar.tone}`}>{pillar.eyebrow}</p>
            <h2 className="mb-2.5 text-xl font-semibold tracking-tight">{pillar.title}</h2>
            <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
              {pillar.summary}
            </p>
          </article>
        ))}
      </section>

      {/* Multilingual & RTL Showcase Preview */}
      <section id="preview" className="palma-container mb-8" aria-label="Multilingual Showcase Preview">
        <ShowcasePreview />
      </section>

      {/* Living-Relative Privacy Charter & MemKernel U > T > A */}
      <section id="privacy" className="palma-container mb-8" aria-label="Living-Relative Privacy Charter">
        <div className="glass-card">
          <div className="mb-4 flex flex-wrap gap-2.5">
            <span className="badge badge-maroon">[U] PRIVACY LOCK</span>
            <span className="badge badge-brass">[T] VERIFIED VITAL</span>
            <span className="badge badge-teal">[A] ORAL MEMORY</span>
          </div>

          <h2 className="mb-2 text-2xl font-semibold tracking-tight">
            Living-Relative Privacy Charter &amp; MemKernel U &gt; T &gt; A
          </h2>
          <p className="mb-6 max-w-3xl text-sm text-[var(--text-secondary)] sm:text-base">
            Your family’s lineage is never a social graph to monetize. Living minors remain
            guardian-locked to Close Household, camera EXIF GPS is stripped automatically, and{' '}
            <strong className="font-semibold text-[var(--text)]">
              Optional E2EE Sync: OFF by Default
            </strong>
            .
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {TRUST_RINGS.map((ring) => (
              <div
                key={ring.badge}
                className={`rounded-xl border p-4 card-${ring.tone} bg-[var(--surface)]`}
              >
                <span className={`badge badge-${ring.tone} mb-2.5`}>{ring.badge}</span>
                <h3 className="mb-1.5 text-base font-semibold">{ring.title}</h3>
                <p className="m-0 text-sm text-[var(--text-secondary)]">{ring.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Native Cross-Platform Showcase Strip (Zero Fake Downloads) */}
      <section id="platforms" className="palma-container" aria-label="Native Platforms & Open Architecture">
        <div className="glass-card">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-maroon">NATIVE LOCAL-FIRST ARCHITECTURE</p>
              <h2 className="mb-2 text-2xl font-semibold tracking-tight">
                Built on Innvt Framework · Unified Spatial Glassmorphism v3
              </h2>
              <p className="m-0 text-sm text-[var(--text-secondary)] sm:text-base">
                Native .NET 10 + Avalonia + compiled Rust <code>libava_mobile_ffi</code> +
                AES-256 SQLCipher + MemKernel U &gt; T &gt; A · Bundle ID{' '}
                <code>{SITE_CONFIG.applicationId}</code> · Ubuntu Snap{' '}
                <code>{SITE_CONFIG.snapName}</code>.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-verified">SQLCipher AES-256</span>
              <span className="badge badge-brass">GEDCOM 7.0</span>
              <span className="badge badge-teal">0 Biometric Faces</span>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {PLATFORM_TARGETS.map((platform) => (
              <div
                key={platform.name}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <h3 className="mb-1 text-base font-semibold">{platform.name}</h3>
                <p className="mono-meta mb-2">{platform.target}</p>
                <p className="m-0 text-xs text-[var(--text-secondary)]">{platform.note}</p>
              </div>
            ))}
          </div>

          <p className="mono-meta mb-0 mt-5">
            Showcase-only site: official signed store packages &amp; CNSA 2.0 release checksums
            publish via PalmaFoundation release channels upon store sign-off.
          </p>
        </div>
      </section>
    </div>
  );
}
