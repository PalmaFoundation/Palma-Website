// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 PalmaFoundation / Innvt contributors.

export type PreviewMode = 'kinship' | 'oral';
export type PreviewLanguage = 'ml' | 'en' | 'hi' | 'ta' | 'ur';

export interface ShowcasePreviewEntry {
  readonly dir: 'ltr' | 'rtl';
  readonly langAttr: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
}

export interface CorePillar {
  readonly id: string;
  readonly tone: 'maroon' | 'brass' | 'teal';
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
}

export interface TrustRingSpec {
  readonly badge: string;
  readonly tone: 'maroon' | 'brass' | 'teal';
  readonly title: string;
  readonly detail: string;
}

export interface PlatformCard {
  readonly name: string;
  readonly target: string;
  readonly note: string;
}

export const CORE_PILLARS: readonly CorePillar[] = [
  {
    id: 'family-tree',
    tone: 'maroon',
    eyebrow: 'MAP · DUAL-LINEAGE & GEDCOM 7.0',
    title: 'Indian & Global Family Trees',
    summary:
      'Model matrilineal ancestral houses, patrilineal lineages, blended, and adoptive bonds cleanly. Resolve exact kinship paths (Valyachan, Ammamma, Mamaji, Thaimaman) across 22 Indian languages and global GEDCOM 7.0 schemas offline.',
  },
  {
    id: 'oral-history',
    tone: 'brass',
    eyebrow: 'PRESERVE · AVA CORE INDIC TRACK',
    title: 'Offline Oral History Studio',
    summary:
      'Capture grandparents’ voices locally with on-device transcription, 22-language translation, natural spoken narration, and heirloom document OCR while keeping original recordings untouched inside your encrypted vault.',
  },
  {
    id: 'gatherings',
    tone: 'teal',
    eyebrow: 'GATHER · CONSENT-FIRST CIRCLES',
    title: 'Milestones, Festivals & Reunions',
    summary:
      'Coordinate Onam, Diwali, Eid, Christmas, memorials, and biennial family reunions directly from your tree with RSVP tracking, elder care notes, and EXIF-stripped albums — zero cloud surveillance.',
  },
];

export const LANGUAGE_OPTIONS: readonly { readonly code: PreviewLanguage; readonly label: string }[] = [
  { code: 'ml', label: 'മലയാളം' },
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'ur', label: 'اردو (RTL)' },
];

export const SHOWCASE_PREVIEWS: Record<PreviewMode, Record<PreviewLanguage, ShowcasePreviewEntry>> = {
  kinship: {
    ml: {
      dir: 'ltr',
      langAttr: 'ml',
      eyebrow: 'MALAYALAM KINSHIP PATH · M.B+ · OFFLINE',
      title: 'വല്യച്ചൻ · Valyachan (Maternal Elder Uncle)',
      body: 'Meera → Lakshmi (Mother) → Devaki Amma [T Verified] → Raghavan Nair (Vadakkedath Matrilineal Lineage). Original oral memories [A] stay isolated from verified civil records [T].',
    },
    en: {
      dir: 'ltr',
      langAttr: 'en',
      eyebrow: 'GLOBAL GEDCOM 7.0 KINSHIP · DEGREE 3 · OFFLINE',
      title: 'Maternal Elder Uncle · Vadakkedath Lineage',
      body: 'Computed deterministically offline in under 5 ms with living minors guardian-locked in MemKernel Ring [U] and zero mandatory cloud account.',
    },
    hi: {
      dir: 'ltr',
      langAttr: 'hi',
      eyebrow: 'HINDI KINSHIP PACK · M.B+ · OFFLINE',
      title: 'मामाजी · Mamaji (मातृ पक्ष के बड़े मामा)',
      body: 'नानीजी (देवकी अम्मा) के माध्यम से सत्यापित पारिवारिक संबंध — जीवित बच्चों की गोपनीयता [U] सुरक्षित रहती है।',
    },
    ta: {
      dir: 'ltr',
      langAttr: 'ta',
      eyebrow: 'TAMIL KINSHIP PACK · M.B+ · OFFLINE',
      title: 'தாய்மாமன் · Thaimaman (Maternal Uncle)',
      body: 'பாட்டி வழியாக உறுதிப்படுத்தப்பட்ட உறவுப் பாதை — ஆஃப்லைன் உரையாடல் நினைவுகள் [A] பாதுகாப்பாக சேமிக்கப்படும்.',
    },
    ur: {
      dir: 'rtl',
      langAttr: 'ur',
      eyebrow: 'URDU RTL KINSHIP PACK · M.B+ · OFFLINE',
      title: 'ماموں جان · خاندانی شجرہ اور رشتے',
      body: 'نانی جان کے ذریعے مصدقہ خاندانی تعلق [T] — زندہ بچوں کی رازداری [U] اور زبانی یادداشتیں [A] الگ محفوظ ہیں۔',
    },
  },
  oral: {
    ml: {
      dir: 'ltr',
      langAttr: 'ml',
      eyebrow: 'ORAL HISTORY STUDIO · OMNILINGUAL-ASR-v2 · [A]',
      title: 'മഴക്കാലത്ത് നാലുകെട്ടിലെ വിളക്ക് കൊളുത്തുമ്പോൾ...',
      body: 'Ammamma Devaki’s 1956 Monsoon Courtyard story — original Malayalam voice preserved untouched with local 22-language translation for diaspora grandchildren.',
    },
    en: {
      dir: 'ltr',
      langAttr: 'en',
      eyebrow: 'ORAL HISTORY STUDIO · SARVAM-TRANSLATE · [A]',
      title: '“When the brass Nilavilakku lamp was lit in the courtyard...”',
      body: 'Original grandparent audio stays encrypted in AES-256 SQLCipher with EXIF GPS auto-stripped from linked heirloom portraits.',
    },
    hi: {
      dir: 'ltr',
      langAttr: 'hi',
      eyebrow: 'ORAL HISTORY STUDIO · SVARA-TTS · [A]',
      title: '“मानसून में आँगन का पीतल का दीप जलते ही सब कहानियाँ सुनते थे...”',
      body: 'दादी-नानी की मूल आवाज़ सुरक्षित रहती है और 22 भारतीय भाषाओं में ऑफ़लाइन अनुवाद व श्रवण उपलब्ध है।',
    },
    ta: {
      dir: 'ltr',
      langAttr: 'ta',
      eyebrow: 'ORAL HISTORY STUDIO · 22 LANGUAGES · [A]',
      title: '“மழைக்கால முற்றத்தில் குத்துவிளக்கு ஏற்றும்போது...”',
      body: 'பாட்டியின் அசல் குரல் ஆஃப்லைனில் பாதுகாக்கப்பட்டு அடுத்த தலைமுறைக்கு மொழிபெயர்க்கப்படுகிறது.',
    },
    ur: {
      dir: 'rtl',
      langAttr: 'ur',
      eyebrow: 'ORAL HISTORY STUDIO · RTL URDU · [A]',
      title: 'پالما · دادی جان کی آبائی حویلی کی زبانی کہانی',
      body: 'اصل آواز مکمل طور پر مقامی انکرپٹڈ والٹ میں محفوظ رہتی ہے — بغیر کسی کلاؤڈ ٹریکنگ یا بائیو میٹرک فیس ٹیگنگ کے۔',
    },
  },
};

export const TRUST_RINGS: readonly TrustRingSpec[] = [
  {
    badge: '[U] PRIVACY LOCK',
    tone: 'maroon',
    title: 'Living-Relative & Minor Custody',
    detail:
      'Living minors remain guardian-locked to Close Household; unconsented or revoked adults auto-mask as “Living Relative” on every GEDCOM 7.0 & Keepsake export.',
  },
  {
    badge: '[T] VERIFIED VITAL',
    tone: 'brass',
    title: 'Provenance-Anchored Records',
    detail:
      'Municipal deeds, civil birth/marriage certificates, and archival citations carry cryptographic digests that anecdotal retellings can never overwrite.',
  },
  {
    badge: '[A] ORAL MEMORY',
    tone: 'teal',
    title: 'Untouched Family Stories',
    detail:
      'Recorded memories, recipes, and family folklore stay faithfully preserved as voice-linked oral history without mutating verified dates or lineages.',
  },
];

export const PLATFORM_TARGETS: readonly PlatformCard[] = [
  { name: 'macOS', target: 'Apple Silicon · Palma.app', note: 'Native Avalonia + SQLCipher AES-256' },
  { name: 'Windows', target: 'Windows 10/11 · MSIX', note: 'Local-first offline heritage vault' },
  { name: 'Linux', target: 'Ubuntu Snap · palma', note: 'Strict-confinement core24 desktop package' },
  { name: 'iOS & iPadOS', target: 'com.palma.app · ARM64', note: 'Unified spatial shell + offline audio' },
  { name: 'Android', target: 'com.palma.app · 16 KB ELF', note: 'Elder-friendly 1.35x & RTL script support' },
];
