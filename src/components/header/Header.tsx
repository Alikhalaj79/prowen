import { openDb } from "@/lib/db";
import HeaderMenu from "./HeaderMenu";
import "./header.css";

const links = [
  { href: "#lifecycle", key: "nav.lifecycle" },
  { href: "#services", key: "nav.services" },
  { href: "#", key: "nav.clubs" },
  { href: "#", key: "nav.why" },
  { href: "#events", key: "nav.details" },
  { href: "#", key: "nav.plans" },
  { href: "#faq", key: "nav.faq" },
];

function Navigation({ labels, locale }: { labels: Record<string, string>; locale: string }) {
  return (
    <nav aria-label={locale === "ar" ? "التنقل الرئيسي" : locale === "de" ? "Hauptnavigation" : "Main navigation"}>
      <ul className="nav">
        {links.map(({ href, key }) => (
          <li key={key}>
            <a href={href}>
              {key === "nav.details"
                ? locale === "ar"
                  ? "التفاصيل"
                  : "Details"
                : labels[key] || key}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default async function Header({ locale }: { locale: string }) {
  const db = openDb();
  const rows = db
    .prepare("SELECT key, value FROM translations WHERE locale = '" + locale + "' AND key LIKE 'nav.%'")
    .all() as { key: string; value: string }[];
  db.close();

  const labels = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  const cta = labels["nav.cta"] || "nav.cta";
  const menuLabels =
    locale === "ar"
      ? { open: "فتح القائمة", close: "إغلاق القائمة", menu: "قائمة الموقع" }
      : locale === "de"
        ? { open: "Navigation öffnen", close: "Navigation schließen", menu: "Menü" }
        : { open: "Open navigation", close: "Close navigation", menu: "Site menu" };

  return (
    <header id="header">
      <div className="header-inner">
        <a href={"/" + locale} className="logo">
          {/* eslint-disable-next-line @next/next/no-img-element -- Preserve the existing image convention. */}
          <img className="logo-img" src="/images/header/Logo w text H 1.png" width={217} height={40} alt="Prowem" />
        </a>

        <div className="header-desktop">
          <Navigation labels={labels} locale={locale} />
          <a href="#" className="header-btn">{cta}</a>
        </div>
        <HeaderMenu openLabel={menuLabels.open} closeLabel={menuLabels.close} menuLabel={menuLabels.menu}>
          <Navigation labels={labels} locale={locale} />
          <a href="#" className="header-btn">{cta}</a>
        </HeaderMenu>
      </div>
    </header>
  );
}
