"use client";

import Link from "next/link";
import { localeCookie, locales, type Locale } from "@/lib/i18n";

const names: Record<Locale, { short: string; long: string }> = {
  nl: { short: "NL", long: "Nederlands" },
  en: { short: "EN", long: "English" },
};

/**
 * Links to the same page in the other language. Clicking also stores the choice
 * in a functional cookie so "/" remembers it next time.
 */
export function LangSwitch({
  current,
  hrefs,
  label,
}: {
  current: Locale;
  hrefs: Record<Locale, string>;
  label: string;
}) {
  return (
    <nav className="lang" aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={hrefs[locale]}
          hrefLang={locale}
          lang={locale}
          className="lang__link"
          aria-current={locale === current ? "true" : undefined}
          aria-label={names[locale].long}
          onClick={() => {
            document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
          }}
        >
          {names[locale].short}
        </Link>
      ))}
    </nav>
  );
}
