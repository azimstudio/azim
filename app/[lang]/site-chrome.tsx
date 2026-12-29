import Image from "next/image";
import ThemeToggle from "./theme-toggle";
import type { Dict, Locale } from "./content";

const sections = [
  { id: "about", key: "about" },
  { id: "timeline", key: "timeline" },
  { id: "projects", key: "projects" },
  { id: "skills", key: "skills" },
  { id: "contact", key: "contact" },
] as const;

export function Header({ lang, t }: { lang: Locale; t: Dict }) {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href={`/${lang}`} aria-label={t.nav.home}>
          <Image
            className="brand-logo brand-logo-dark"
            src="/marca/assets/logo-azim.svg"
            width={48}
            height={50}
            alt="AZIM"
            unoptimized
            priority
          />
          <Image
            className="brand-logo brand-logo-light"
            src="/marca/assets/logo-azim-claro.svg"
            width={48}
            height={50}
            alt="AZIM"
            unoptimized
            priority
          />
          <span className="status-dot" aria-hidden="true" />
        </a>

        <nav className="links" aria-label="Secciones">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {t.nav[s.key]}
            </a>
          ))}
        </nav>

        <div className="actions">
          <ThemeToggle label={t.nav.theme} />
          <a className="lang" href={lang === "es" ? "/en" : "/es"} aria-label={t.nav.lang}>
            {lang === "es" ? "EN" : "ES"}
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer({ t }: { t: Dict }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span>© 2026 {t.footer}</span>
        <span className="footer-links">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/marca/index.html">{t.nav.brand}</a>
          <span className="mono">{t.contact.location}</span>
        </span>
      </div>
    </footer>
  );
}
