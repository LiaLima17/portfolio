"use client";

import { Command, Github } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { sections, site } from "@/lib/site";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";
import LanguageToggle from "./LanguageToggle";
import MobileMenu from "./MobileMenu";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const { locale, t } = useI18n();
  const [name, tld] = site.badge.split(".");

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav
        aria-label={t.a11y.mainNav}
        className="glass glass-blur mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 sm:px-5"
      >
        <Link href={`/${locale}`} className="group flex items-center gap-3" aria-label={`${site.badge} — ${t.a11y.backHome}`}>
          <span className="text-[15px] font-medium tracking-tight text-fg">
            <span className="text-accent-2 transition-opacity group-hover:opacity-80">{"//"}</span> {name}
            <span className="text-accent">.{tld}</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {sections.map((section) => (
            <li key={section.id}>
              <Link
                href={`/${locale}#${section.id}`}
                className="rounded-full px-2.5 py-2 text-sm text-muted transition duration-200 hover:bg-line/[0.06] hover:text-fg xl:px-3.5"
              >
                {t.nav[section.navKey]}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label={t.palette.open}
            title={t.palette.open}
            className="btn-ghost hidden h-10 items-center gap-1.5 rounded-full px-3 text-xs font-medium md:inline-flex"
          >
            <Command aria-hidden="true" className="h-3.5 w-3.5" />K
          </button>

          {site.socials.github && (
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="btn-ghost hidden h-10 w-10 items-center justify-center rounded-full sm:inline-flex"
            >
              <Github aria-hidden="true" className="h-[18px] w-[18px]" />
            </a>
          )}
          <LanguageToggle />
          <ThemeToggle />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
