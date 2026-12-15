"use client";

import { Instagram } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/lib/site";
import MobileMenu from "./MobileMenu";

const menuLinks = navLinks.filter((link) => link.href !== "/");

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-lilac/30 bg-white/90 shadow-[0_10px_35px_rgba(90,59,140,0.06)] backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link href="/" className="shrink-0" aria-label="Lia Lima, voltar ao início">
          <span className="font-serif text-[28px] font-medium leading-none tracking-tight text-plum">
            Lia Lima
          </span>
          <span className="ml-3 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-violet md:inline">
            Itapeva/SP
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {menuLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 font-serif text-[19px] leading-none transition duration-200 ${
                    active ? "bg-violet text-white" : "text-slate hover:bg-cloud hover:text-violet"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-violet px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-plum"
          >
            <Instagram aria-hidden="true" className="h-4 w-4" />
            Orçamento
          </a>
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
