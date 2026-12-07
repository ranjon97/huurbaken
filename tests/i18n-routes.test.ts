import { describe, expect, it } from "vitest";
import { isLocale, locales, pickLocale } from "@/lib/i18n";
import { pageForSlug, pageKeys, pathFor, slugs, staticSlugParams } from "@/lib/routes";

describe("pickLocale", () => {
  it("prefers a valid cookie over the header", () => {
    expect(pickLocale("nl-NL,nl;q=0.9", "en")).toBe("en");
  });
  it("ignores an invalid cookie", () => {
    expect(pickLocale("en-GB,en;q=0.9", "de")).toBe("en");
  });
  it("respects q-weights", () => {
    expect(pickLocale("en;q=0.4, nl;q=0.8")).toBe("nl");
    expect(pickLocale("de, en;q=0.5, nl;q=0.4")).toBe("en");
  });
  it("falls back to Dutch when nothing matches or header is missing", () => {
    expect(pickLocale("de-DE,fr;q=0.8")).toBe("nl");
    expect(pickLocale(null)).toBe("nl");
    expect(pickLocale("")).toBe("nl");
  });
  it("skips q=0 entries and tolerates garbage", () => {
    expect(pickLocale("nl;q=0, en;q=0.1")).toBe("en");
    expect(pickLocale(";;;,q=,,")).toBe("nl");
  });
  it("isLocale guards types", () => {
    expect(isLocale("nl")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});

describe("routes", () => {
  it("has a slug for every page in every locale, unique within a locale", () => {
    for (const locale of locales) {
      const values = pageKeys.map((k) => slugs[locale][k]);
      expect(new Set(values).size).toBe(values.length);
    }
  });
  it("round-trips slug to page", () => {
    for (const locale of locales) {
      for (const key of pageKeys.filter((k) => k !== "home")) {
        expect(pageForSlug(locale, slugs[locale][key])).toBe(key);
      }
    }
  });
  it("does not resolve a slug from the other locale or unknown slugs", () => {
    expect(pageForSlug("en", "zo-werkt-het")).toBeNull();
    expect(pageForSlug("nl", "how-it-works")).toBeNull();
    expect(pageForSlug("nl", "nope")).toBeNull();
  });
  it("builds paths", () => {
    expect(pathFor("nl", "home")).toBe("/nl");
    expect(pathFor("en", "howItWorks")).toBe("/en/how-it-works");
  });
  it("enumerates every static param pair exactly once", () => {
    const params = staticSlugParams();
    expect(params).toHaveLength(locales.length * (pageKeys.length - 1));
    expect(new Set(params.map((p) => `${p.locale}/${p.slug}`)).size).toBe(params.length);
  });
});
