import { navLinks, site } from "@/lib/site";
import MobileMenu from "./MobileMenu";
import QuoteButton from "./QuoteButton";

export default function Header() {
  const [name, tld] = site.badge.split(".");

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav
        aria-label="Navegação principal"
        className="glass mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 sm:px-5"
      >
        {/* Distintivo dev + status */}
        <a href="#top" className="group flex items-center gap-3" aria-label={`${site.badge} — voltar ao início`}>
          <span className="text-[15px] font-medium tracking-tight text-white">
            <span className="text-violet-400 transition-colors group-hover:text-violet-300">{"//"}</span> {name}
            <span className="text-sky-400">.{tld}</span>
          </span>

          <span className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-1 sm:px-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-300 sm:inline">
              online
            </span>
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
          <QuoteButton label="Orçamento" size="sm" variant="ghost" />
          <MobileMenu />
        </div>
      </nav>
    </header>
  );
}
