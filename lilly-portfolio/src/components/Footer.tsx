import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { site } from "@/lib/site";

const linkClass =
  "group inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2.5 text-sm text-slate-300 transition duration-300 hover:border-violet-400/50 hover:text-white hover:shadow-[0_0_24px_rgba(139,92,246,0.35)]";

export default function Footer() {
  const [name, tld] = site.badge.split(".");

  // Só entram no rodapé os contatos preenchidos em src/lib/site.ts.
  const extraLinks = [
    { label: "GitHub", url: site.socials.github, icon: Github },
    { label: "LinkedIn", url: site.socials.linkedin, icon: Linkedin },
    { label: "E-mail", url: site.contact.email ? `mailto:${site.contact.email}` : "", icon: Mail },
  ].filter((link) => link.url);

  return (
    <footer className="relative bg-black px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-lg font-medium tracking-tight text-white">
              <span className="text-violet-400">{"//"}</span> {name}
              <span className="text-sky-400">.{tld}</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">{site.role}</p>
          </div>

          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <Instagram aria-hidden="true" className="h-4 w-4 text-violet-300" />
                <span>
                  <span className="sr-only">Instagram: </span>
                  {site.instagram.handle}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-slate-500 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                />
              </a>
            </li>
            {extraLinks.map(({ label, url, icon: Icon }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Icon aria-hidden="true" className="h-4 w-4 text-violet-300" />
                  {label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-slate-500 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <p>Feito com Next.js, Tailwind CSS e poeira estelar.</p>
        </div>
      </div>
    </footer>
  );
}
