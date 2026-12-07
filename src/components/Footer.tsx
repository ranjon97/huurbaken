import Link from "next/link";
import { getDict } from "@/content";
import type { Locale } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link href={pathFor(locale, "home")} aria-label={t.a11y.home}>
            <Logo onDark label="Huurbaken" />
          </Link>
          <p>{t.footer.about}</p>
        </div>
        <nav aria-label={t.a11y.footerNav}>
          <h2 className="footer__title">{t.footer.pagesTitle}</h2>
          <ul className="footer__list">
            <li><Link href={pathFor(locale, "howItWorks")}>{t.nav.howItWorks}</Link></li>
            <li><Link href={pathFor(locale, "about")}>{t.nav.about}</Link></li>
            <li><Link href={pathFor(locale, "faq")}>{t.nav.faq}</Link></li>
            <li><Link href={pathFor(locale, "contact")}>{t.nav.contact}</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="footer__title">{t.footer.contactTitle}</h2>
          <ul className="footer__list">
            <li><a href={`tel:${t.contactPage.phone.replace(/\s/g, "")}`}>{t.contactPage.phone}</a></li>
            <li><a href={`mailto:${t.contactPage.email}`}>{t.contactPage.email}</a></li>
            <li>
              {t.contactPage.address.map((line) => (
                <span key={line} className="footer__line">{line}</span>
              ))}
            </li>
          </ul>
        </div>
        <div>
          <h2 className="footer__title">{t.footer.legalTitle}</h2>
          <ul className="footer__list">
            <li><Link href={pathFor(locale, "privacy")}>{t.pages.privacy.title}</Link></li>
            <li><Link href={pathFor(locale, "imprint")}>{t.pages.imprint.title}</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>{t.footer.demo}</p>
        <p>{t.footer.rights}</p>
      </div>
    </footer>
  );
}
