"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { sections } from "@/lib/site";

/** Menu de navegação para telas pequenas (o menu completo só cabe do tablet grande para cima). */
export default function MobileMenu() {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    ...sections.map((section) => ({ href: `/${locale}#${section.id}`, label: t.nav[section.navKey] })),
    { href: `/${locale}/freela`, label: t.nav.freela },
  ];

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="btn-ghost flex h-10 w-10 items-center justify-center rounded-full"
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
      </button>

      {open && (
        <ul
          id="mobile-menu"
          className="absolute right-0 top-full mt-4 w-56 animate-modal-in rounded-2xl border border-line/10 bg-surface/95 p-2 shadow-2xl shadow-purple-950/20 backdrop-blur-md"
        >
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-[15px] text-muted transition hover:bg-line/[0.07] hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
