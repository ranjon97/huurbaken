import Link from "next/link";
import { getDict } from "@/content";
import { locales } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";

/** Rendered inside the locale layout, which has no access to the requested locale: show both languages. */
export default function NotFound() {
  return (
    <main id="content" className="not-found">
      <div className="container">
        {locales.map((locale) => {
          const t = getDict(locale).notFound;
          return (
            <section key={locale} lang={locale}>
              <h1>{t.title}</h1>
              <p>{t.text}</p>
              <Link href={pathFor(locale, "home")} className="btn btn--ink">
                {t.home}
              </Link>
            </section>
          );
        })}
      </div>
    </main>
  );
}
