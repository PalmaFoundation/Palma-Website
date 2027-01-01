// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function read(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), "utf8");
}

const pkg = JSON.parse(read("package.json"));
const nextConfig = read("next.config.ts");
const dockerfile = read("Dockerfile");
const dockerignore = read(".dockerignore");
const healthRoute = read("app/api/health/route.ts");
const layoutTsx = read("app/layout.tsx");
const pageTsx = read("app/page.tsx");
const globalsCss = read("app/globals.css");
const headerTsx = read("components/SiteHeader.tsx");
const previewTsx = read("components/ShowcasePreview.tsx");
const footerTsx = read("components/SiteFooter.tsx");
const siteConfigTs = read("lib/site-config.ts");
const envExample = read(".env.production.example");
const readmeMd = read("README.md");
const showcaseContentTs = read("lib/showcase-content.ts");
const logoSvg = read("public/brand/palma-logo.svg");
const licenseTxt = read("LICENSE");
const securityMd = read("SECURITY.md");
const codeowners = read(".github/CODEOWNERS");
const zeroLeakCi = read(".github/workflows/zero-leak-ci.yml");
const gitignore = read(".gitignore");

test("Step 12 Next.js 16.5.3 standalone stack, OWASP headers, and health route match Innvt standard", () => {
  assert.equal(pkg.name, "palma-website");
  assert.equal(pkg.license, "Apache-2.0");
  assert.equal(pkg.dependencies.next, "16.5.3");
  assert.equal(pkg.dependencies.react, "19.2.4");
  assert.equal(pkg.dependencies["react-dom"], "19.2.4");
  assert.equal(pkg.devDependencies["eslint-config-next"], "16.5.3");
  assert.match(pkg.devDependencies.tailwindcss, /^\^?4\./);
  assert.match(pkg.scripts.build, /next build --webpack/);

  // next.config.ts standalone + security headers
  assert.match(nextConfig, /output:\s*'standalone'/);
  assert.match(nextConfig, /poweredByHeader:\s*false/);
  assert.match(nextConfig, /Content-Security-Policy/);
  assert.match(nextConfig, /Strict-Transport-Security/);
  assert.match(nextConfig, /X-Content-Type-Options/);
  assert.match(nextConfig, /X-Frame-Options/);
  assert.match(nextConfig, /Referrer-Policy/);
  assert.match(nextConfig, /Permissions-Policy/);
  assert.match(nextConfig, /Cross-Origin-Opener-Policy/);

  // /api/health readiness route
  assert.match(healthRoute, /ok:\s*true/);
  assert.match(healthRoute, /service:\s*'palma-website'/);
  assert.match(healthRoute, /'Cache-Control':\s*'no-store'/);

  // Multi-stage non-root node:22-alpine Dockerfile + .dockerignore + BlueServer-Dev URL defaults
  assert.match(dockerfile, /FROM node:22-alpine AS base/);
  assert.match(dockerfile, /RUN npm ci/);
  assert.match(dockerfile, /ARG NEXT_PUBLIC_SITE_URL=https:\/\/dev\.palma\.innvt\.in/);
  assert.match(dockerfile, /ENV PORT=3000/);
  assert.match(dockerfile, /EXPOSE 3000/);
  assert.match(dockerfile, /--gid 1001 nodejs/);
  assert.match(dockerfile, /--uid 1001 nextjs/);
  assert.match(dockerfile, /USER nextjs/);
  assert.match(dockerfile, /HEALTHCHECK[\s\S]*http:\/\/127\.0\.0\.1:3000\/api\/health/);
  assert.match(dockerignore, /node_modules/);
  assert.match(dockerignore, /\.next/);

  // Canonical Innvt subdomain policy: dev.palma.innvt.in -> palma.innvt.in (configurable via NEXT_PUBLIC_SITE_URL)
  assert.equal(pkg.homepage, "https://palma.innvt.in");
  assert.match(siteConfigTs, /https:\/\/dev\.palma\.innvt\.in/);
  assert.match(siteConfigTs, /process\.env\.NEXT_PUBLIC_SITE_URL/);
  assert.match(envExample, /NEXT_PUBLIC_SITE_URL=https:\/\/dev\.palma\.innvt\.in/);
  assert.match(readmeMd, /https:\/\/dev\.palma\.innvt\.in/);
  assert.match(readmeMd, /https:\/\/palma\.innvt\.in/);
  for (const src of [siteConfigTs, dockerfile, envExample, readmeMd, JSON.stringify(pkg)]) {
    assert.doesNotMatch(src, /https:\/\/(?:dev\.)?palma\.app\b/i);
  }
});

test("Governance files enforce Apache-2.0, NSA CNSA 2.0 SECURITY.md, sanitized CODEOWNERS, and zero-leak guard", () => {
  assert.match(licenseTxt, /Apache License/);
  assert.match(licenseTxt, /Version 2\.0/);
  assert.match(securityMd, /NSA CNSA 2\.0/);
  assert.match(securityMd, /ML-KEM-1024/);
  assert.match(securityMd, /ML-DSA-87/);
  assert.match(codeowners, /\*\s+@jirankurian/);
  assert.equal(
    codeowners
      .split("\n")
      .filter((line) => !line.trim().startsWith("#"))
      .join("\n")
      .includes("jirankurian-A0018-CYB"),
    false,
    "Active CODEOWNERS rules must never reference external/corporate handle"
  );
  assert.match(zeroLeakCi, /Zero-Leak Security Guard/);
  assert.match(gitignore, /libava_mobile_ffi/);
  assert.match(gitignore, /_private\//);
  assert.match(gitignore, /\.next\//);
});

test("W01 Website locks Heritage Nilavilakku Maroon & Antique Teak WCAG AA/AAA tokens and Glassmorphism v3", () => {
  assert.match(globalsCss, /@import\s+'tailwindcss';/);

  // Dark Mode (Deep Teak-Obsidian)
  assert.match(globalsCss, /--canvas:\s*#100B0C/i);
  assert.match(globalsCss, /--accent:\s*#E05263/i);
  assert.match(globalsCss, /--accent-hover:\s*#F27A88/i);
  assert.match(globalsCss, /--on-accent:\s*#190508/i);
  assert.match(globalsCss, /--secondary:\s*#D4A373/i);
  assert.match(globalsCss, /--story-teal:\s*#5EEAD4/i);

  // Light Mode (Warm Ivory-Alabaster)
  assert.match(globalsCss, /--canvas:\s*#FAF7F5/i);
  assert.match(globalsCss, /--accent:\s*#9B1D34/i);
  assert.match(globalsCss, /--accent-hover:\s*#7E1428/i);
  assert.match(globalsCss, /--on-accent:\s*#FFFFFF/i);
  assert.match(globalsCss, /--secondary:\s*#7A532E/i);
  assert.match(globalsCss, /--story-teal:\s*#0F766E/i);

  // Spatial Glassmorphism v3 + Elder 1.35x + Reduced Motion/Transparency
  assert.match(globalsCss, /backdrop-filter:\s*blur\(24px\)/);
  assert.match(globalsCss, /prefers-reduced-transparency:\s*reduce/);
  assert.match(globalsCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(globalsCss, /--font-scale:\s*1\.35/);
});

test("Showcase-Only boundary: semantic landmarks, Palma Logo Slot SVG, privacy charter, zero fake downloads, zero app runtime", () => {
  assert.match(headerTsx, /<header\b/);
  assert.match(layoutTsx, /<main\b/);
  assert.match(footerTsx, /<footer\b/);
  assert.match(headerTsx, /palma-logo-slot/);
  assert.match(headerTsx, /\/brand\/palma-logo\.svg/);
  assert.match(pageTsx, /Connecting Generations\./);
  assert.match(pageTsx, /Uniting Families\./);
  assert.match(siteConfigTs, /com\.palma\.app/);
  assert.match(pageTsx, /Optional E2EE Sync: OFF by Default/);
  assert.match(pageTsx, /GEDCOM 7\.0/);

  // Swappable vector Logo Slot SVG (zero raster embeds)
  assert.match(logoSvg, /viewBox="0 0 1024 1024"/);
  assert.doesNotMatch(logoSvg, /<image\b/i);

  // Zero fake download binaries, external CDN scripts, or embedded app runtime
  for (const src of [layoutTsx, pageTsx, headerTsx, previewTsx, footerTsx]) {
    assert.doesNotMatch(src, /href="[^"]*\.(dmg|pkg|exe|msi|msix|apk|ipa|snap|AppImage)"/i);
    assert.doesNotMatch(src, /<script[^>]+src="https?:\/\//i);
    assert.doesNotMatch(src, /<link[^>]+href="https?:\/\//i);
  }
  assert.equal(fs.existsSync(path.join(rootDir, "index.html")), false, "Legacy static index.html should be removed");
});

test("Interactive multilingual showcase supports Kinship/Oral previews, ML/EN/HI/TA/UR(RTL), Dark/Light & Elder 1.35x toggles", () => {
  for (const mode of ["kinship", "oral"]) {
    assert.match(previewTsx, new RegExp(`data-mode="${mode}"`));
    assert.match(showcaseContentTs, new RegExp(`\\b${mode}:`));
  }
  for (const lang of ["ml", "en", "hi", "ta", "ur"]) {
    assert.match(showcaseContentTs, new RegExp(`\\b${lang}:`));
  }
  assert.match(showcaseContentTs, /dir:\s*'rtl'/);
  assert.match(previewTsx, /dir=\{entry\.dir\}/);
  assert.match(headerTsx, /dataset\.theme/);
  assert.match(headerTsx, /dataset\.elder/);
});

test("Zero retired legacy identifiers anywhere in Palma Website", () => {
  const bannedA = String.fromCharCode(106, 111, 118, 105, 116, 104);
  const bannedB = String.fromCharCode(110, 101, 120, 117, 115);
  const bannedC = String.fromCharCode(116, 104, 97, 114, 97, 118, 97, 100);

  const filesToScan = [
    "package.json",
    "next.config.ts",
    "Dockerfile",
    "README.md",
    "NOTICE",
    "app/layout.tsx",
    "app/page.tsx",
    "app/globals.css",
    "app/api/health/route.ts",
    "components/SiteHeader.tsx",
    "components/ShowcasePreview.tsx",
    "components/SiteFooter.tsx",
    "lib/site-config.ts",
    "lib/showcase-content.ts",
    "public/brand/palma-logo.svg",
    "public/manifest.webmanifest",
  ];

  for (const rel of filesToScan) {
    const lower = read(rel).toLowerCase();
    assert.equal(lower.includes(bannedA), false, `${rel} must not contain retired legacy identifier`);
    assert.equal(lower.includes(bannedB), false, `${rel} must not contain retired runtime identifier`);
    assert.equal(lower.includes(bannedC), false, `${rel} must not contain retired pre-rename identifier`);
  }
});
