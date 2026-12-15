import { ArrowUpRight, Github, Instagram } from "lucide-react";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";

const linkClass =
  "group inline-flex items-center gap-3 rounded-full border border-lilac/30 px-4 py-2.5 text-sm text-plum transition duration-300 hover:border-violet hover:bg-violet hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-lilac/30 bg-cloud px-4 pb-10 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-serif text-[clamp(4rem,13vw,10rem)] font-medium leading-[0.82] tracking-[-0.04em] text-plum">
          Lia Lima
        </p>

        <div className="mt-12 flex flex-col gap-10 border-t border-lilac/35 pt-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="max-w-xs leading-relaxed text-slate">
              {site.role}. De Itapeva/SP para onde a ideia chamar.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-violet">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <Instagram aria-hidden="true" className="h-4 w-4" />
                <span>
                  <span className="sr-only">Instagram: </span>
                  {site.instagram.handle}
                </span>
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-60 transition group-hover:opacity-100" />
              </a>
            </li>
            <li>
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 opacity-60 transition group-hover:opacity-100" />
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-lilac/35 pt-6 text-xs text-violet sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <p>Feito com Next.js e Cormorant Garamond.</p>
        </div>
      </div>
    </footer>
  );
}
