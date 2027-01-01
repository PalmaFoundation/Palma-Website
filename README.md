# Palma Showcase Website (`palma-website`)

Official **Next.js 16.5.3 App Router (`output: 'standalone'`)** brand & showcase website for **Palma** (*പാൽമ* / *پالما* — *"Connecting Generations. Uniting Families."*), under **PalmaFoundation** (`Innvt` ecosystem).

## Scope: Strictly Showcase-Only

This website introduces Palma's local-first family tree, offline oral history studio, living-relative privacy charter (`MemKernel U > T > A`), and cross-platform architecture. It **never** embeds the native Palma application runtime, does **not** ship fake download URLs, and loads **zero** third-party CDN scripts or trackers.

## Design System & Accessibility

- **Theme:** Heritage Nilavilakku Maroon & Antique Teak Glassmorphism v3 with Dark (`#100B0C` / `#E05263` / `#F27A88` / `#D4A373`) and Light (`#FAF7F5` / `#9B1D34` / `#7E1428` / `#7A532E`) toggle.
- **Accessibility:** WCAG 2.1 AA/AAA contrast pairs, Elder `1.35x` typography scale toggle, live RTL Urdu (`dir="rtl"`) showcase preview, skip-to-content link, keyboard focus rings, and `prefers-reduced-transparency` / `prefers-reduced-motion` fallbacks.

## Canonical URLs & Environment Configuration

- **Dev Preview (`BlueServer-Dev`):** `https://dev.palma.innvt.in` *(default `NEXT_PUBLIC_SITE_URL`, automatically emits `noindex, nofollow`)*
- **Production (Permanent Innvt Product URL):** `https://palma.innvt.in` *(set `NEXT_PUBLIC_SITE_URL=https://palma.innvt.in` or a future custom domain at build/deploy time with zero code changes)*

## Development & Container Build

```bash
npm ci
npm run type-check
npm run lint
npm test
npm run build
```

Production standalone container (`node:22-alpine`, non-root UID/GID `1001`, `/api/health` readiness check):

```bash
npm run docker:build
```

## License & Security

- Licensed under the **Apache License, Version 2.0** (see [LICENSE](LICENSE)).
- Adheres to **NSA CNSA 2.0** post-quantum security & disclosure standards (see [SECURITY.md](SECURITY.md)).
