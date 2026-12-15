"use client";

import { Instagram, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-lilac/35 text-plum transition hover:bg-cloud"
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
      </button>

      {open && (
        <ul
          id="mobile-menu"
          className="absolute right-0 top-full mt-3 w-72 animate-modal-in rounded-3xl border border-lilac/35 bg-white p-2 shadow-2xl shadow-violet/15"
        >
          {navLinks.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-2xl px-4 py-3 font-serif text-2xl leading-none transition ${
                    active ? "bg-violet text-white" : "text-plum hover:bg-cloud hover:text-violet"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-1 border-t border-lilac/35 pt-1">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-2xl px-4 py-3 text-[15px] font-semibold text-plum transition hover:bg-cloud hover:text-violet"
            >
              <Instagram aria-hidden="true" className="h-4 w-4" />
              Orçamento no Instagram
            </a>
          </li>
        </ul>
      )}
    </div>
  );
}
