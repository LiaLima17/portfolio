"use client";

import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/lib/site";

const linkClass =
  "group inline-flex items-center gap-3 rounded-full border border-line/10 px-4 py-2.5 text-sm text-muted transition duration-300 hover:border-accent-2/50 hover:text-fg hover:shadow-[0_0_24px_rgb(var(--accent-2)/0.3)]";

export default function Footer() {
  const { locale, t } = useI18n();
  const [name, tld] = site.badge.split(".");

  // Só entram no rodapé os contatos preenchidos em src/lib/site.ts.
  const links = [
    { label: "GitHub", url: site.socials.github, icon: Github },
    { label: "LinkedIn", url: site.socials.linkedin, icon: Linkedin },
    { label: t.contact.email, url: site.contact.email ? `mailto:${site.contact.email}` : "", icon: Mail },
    { label: site.instagram.handle, url: site.instagram.url, icon: Instagram },
  ].filter((link) => link.url);

  return (
    <footer className="relative border-t border-line/10 bg-surface/80 px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-lg font-medium tracking-tight text-fg">
              <span className="text-accent-2">{"//"}</span> {name}
              <span className="text-accent">.{tld}</span>
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-subtle">{t.role}</p>
            <Link href={`/${locale}/freela`} className="mt-3 inline-block text-sm text-muted underline-offset-4 hover:text-fg hover:underline">
              {t.nav.freela}
            </Link>
          </div>

          <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {links.map(({ label, url, icon: Icon }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <Icon aria-hidden="true" className="h-4 w-4 text-accent-2" />
                  {label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-subtle transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line/10 pt-6 text-xs text-subtle sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
          <p className="hidden md:block">{t.footer.paletteHint}</p>
          <p>{t.footer.made}</p>
        </div>
      </div>
    </footer>
  );
}
