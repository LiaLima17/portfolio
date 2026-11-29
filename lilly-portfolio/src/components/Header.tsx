import { Github } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [name, tld] = site.badge.split(".");

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav
        aria-label="Navegação principal"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 sm:px-5"
      >
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.badge} — voltar ao início`}>
          <span className="text-[15px] font-medium tracking-tight text-white">
            <span className="text-violet-400 transition-colors group-hover:text-violet-300">{"//"}</span> {name}
            <span className="text-sky-400">.{tld}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-2.5 py-2 text-sm text-slate-300 transition duration-200 hover:bg-white/[0.06] hover:text-white xl:px-3.5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {site.socials.github && (
            <a
              href={site.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          )}
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}