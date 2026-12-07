import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { PageFrame } from "../PageFrame";
import { PageHero } from "../sections";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const p = getDict(locale).privacyPage;
  return (
    <PageFrame locale={locale} page="privacy">
      <PageHero title={p.title} lead={p.intro} />
      <section className="section section--flush-top">
        <div className="container container--narrow prose prose--legal">
          <p className="prose__meta">{p.updated}</p>
          {p.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}

export function ImprintPage({ locale }: { locale: Locale }) {
  const p = getDict(locale).imprintPage;
  return (
    <PageFrame locale={locale} page="imprint">
      <PageHero title={p.title} lead={p.lead} />
      <section className="section section--flush-top">
        <div className="container container--narrow">
          <dl className="facts">
            {p.rows.map((row) => (
              <div key={row.label} className="facts__row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
          <div className="prose prose--legal">
            <h2>{p.disclaimerTitle}</h2>
            <p>{p.disclaimer}</p>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
