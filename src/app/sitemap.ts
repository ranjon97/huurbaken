import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { pageKeys, pathFor, siteUrl } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return locales.flatMap((locale) =>
    pageKeys.map((page) => ({
      url: `${base}${pathFor(locale, page)}`,
      changeFrequency: page === "home" ? ("weekly" as const) : ("monthly" as const),
      priority: page === "home" ? 1 : page === "contact" ? 0.9 : 0.6,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${base}${pathFor(l, page)}`])) },
    })),
  );
}
