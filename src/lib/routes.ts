import { locales, type Locale } from "./i18n";

export const pageKeys = [
  "home",
  "howItWorks",
  "about",
  "faq",
  "contact",
  "privacy",
  "imprint",
] as const;
export type PageKey = (typeof pageKeys)[number];

/** Localized URL slugs. The home page has an empty slug. */
export const slugs: Record<Locale, Record<PageKey, string>> = {
  nl: {
    home: "",
    howItWorks: "zo-werkt-het",
    about: "over-ons",
    faq: "veelgestelde-vragen",
    contact: "contact",
    privacy: "privacy",
    imprint: "colofon",
  },
  en: {
    home: "",
    howItWorks: "how-it-works",
    about: "about",
    faq: "faq",
    contact: "contact",
    privacy: "privacy",
    imprint: "imprint",
  },
};

export function pathFor(locale: Locale, page: PageKey): string {
  const slug = slugs[locale][page];
  return slug ? `/${locale}/${slug}` : `/${locale}`;
}

export function pageForSlug(locale: Locale, slug: string): PageKey | null {
  const hit = pageKeys.find((key) => key !== "home" && slugs[locale][key] === slug);
  return hit ?? null;
}

/** Every [locale]/[slug] pair that must be pre-rendered (home is its own route). */
export function staticSlugParams(): { locale: Locale; slug: string }[] {
  return locales.flatMap((locale) =>
    pageKeys
      .filter((key) => key !== "home")
      .map((key) => ({ locale, slug: slugs[locale][key] })),
  );
}

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
