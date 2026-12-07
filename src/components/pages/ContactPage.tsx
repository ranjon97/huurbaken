import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { LeadForm } from "../LeadForm";
import { PageFrame } from "../PageFrame";
import { PageHero } from "../sections";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const p = t.contactPage;
  return (
    <PageFrame locale={locale} page="contact">
      <PageHero title={p.title} lead={p.lead} />
      <section className="section section--flush-top">
        <div className="container contact">
          <div className="card contact__form">
            <h2>{p.formTitle}</h2>
            <LeadForm locale={locale} text={t.form} privacyHref={pathFor(locale, "privacy")} variant="full" />
          </div>
          <aside className="contact__details" aria-labelledby="direct-title">
            <h2 id="direct-title">{p.detailsTitle}</h2>
            <dl>
              <dt>{p.phoneLabel}</dt>
              <dd><a href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a></dd>
              <dt>{p.emailLabel}</dt>
              <dd><a href={`mailto:${p.email}`}>{p.email}</a></dd>
              <dt>{p.addressLabel}</dt>
              <dd>
                {p.address.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </dd>
              <dt>{p.hoursLabel}</dt>
              <dd>{p.hours}</dd>
            </dl>
            <p className="contact__note">{p.note}</p>
          </aside>
        </div>
      </section>
    </PageFrame>
  );
}
