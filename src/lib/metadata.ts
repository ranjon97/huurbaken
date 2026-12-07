import type { Metadata } from "next";
import { getDict } from "@/content";
import { locales, type Locale } from "./i18n";
import { pathFor, siteUrl, type PageKey } from "./routes";

export function buildMetadata(locale: Locale, page: PageKey): Metadata {
  const t = getDict(locale);
  const { title, description } = t.pages[page];
  const languages = Object.fromEntries(locales.map((l) => [l, pathFor(l, page)]));
  const other = locales.filter((l) => l !== locale).map((l) => getDict(l).meta.ogLocale);
  return {
    // The layout's title template does not apply to a page in the same segment, so the home page spells it out.
    title: page === "home" ? { absolute: `${title} | ${t.meta.siteName}` } : title,
    description,
    alternates: { canonical: pathFor(locale, page), languages: { ...languages, "x-default": pathFor("nl", page) } },
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      title: `${title} | ${t.meta.siteName}`,
      description,
      url: pathFor(locale, page),
      locale: t.meta.ogLocale,
      alternateLocale: other,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: `${t.meta.siteName}: ${t.meta.tagline}` }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${t.meta.siteName}`, description, images: ["/og.png"] },
  };
}

export { siteUrl };
