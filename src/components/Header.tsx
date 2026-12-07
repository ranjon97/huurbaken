import Link from "next/link";
import { getDict } from "@/content";
import { locales, type Locale } from "@/lib/i18n";
import { pathFor, type PageKey } from "@/lib/routes";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { NavMenu } from "./NavMenu";

export function Header({ locale, page }: { locale: Locale; page: PageKey }) {
  const t = getDict(locale);
  const hrefs = Object.fromEntries(locales.map((l) => [l, pathFor(l, page)])) as Record<Locale, string>;
  const items = [
    { href: pathFor(locale, "howItWorks"), label: t.nav.howItWorks },
    { href: pathFor(locale, "about"), label: t.nav.about },
    { href: pathFor(locale, "faq"), label: t.nav.faq },
    { href: pathFor(locale, "contact"), label: t.nav.contact },
  ];
  return (
    <header className="header">
      <div className="header__inner">
        <Link href={pathFor(locale, "home")} className="header__logo" aria-label={t.a11y.home}>
          <Logo label="Huurbaken" />
        </Link>
        <NavMenu items={items} label={t.a11y.primaryNav} openLabel={t.nav.menuOpen} closeLabel={t.nav.menuClose}>
          <div className="nav__tools">
            <LangSwitch current={locale} hrefs={hrefs} label={t.a11y.language} />
            <Link href={`${pathFor(locale, "home")}#offer`} className="btn btn--ink btn--small">
              {t.nav.cta}
            </Link>
          </div>
        </NavMenu>
      </div>
    </header>
  );
}
