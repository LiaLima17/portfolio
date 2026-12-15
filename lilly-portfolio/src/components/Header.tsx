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
    <header className="fixed inset-x-0 top-0 z-40 border-b border-lilac/15 bg-ink backdrop-blur-md">
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link href="/" className="shrink-0" aria-label="Lia Lima, voltar ao início">
          <span className="font-serif text-[28px] font-medium leading-none tracking-tight text-mist">
            Lia Lima
          </span>
          <span className="ml-3 hidden font-mono text-[10px] uppercase tracking-[0.22em] text-lilac md:inline">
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
                    active ? "bg-mist text-ink" : "text-mist/85 hover:bg-plum hover:text-white"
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
            className="inline-flex items-center gap-2 rounded-full bg-mist px-4 py-2.5 text-[13px] font-semibold text-ink transition hover:bg-white"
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
