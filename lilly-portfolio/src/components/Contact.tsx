"use client";

import { ArrowRight, ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/lib/site";

const cardClass =
  "glass group flex items-center justify-between gap-4 rounded-2xl px-5 py-4 transition duration-300 hover:border-accent/40";

/** Contato pensado para recrutadores: canais diretos, currículo e, por último, o link de freela. */
export default function Contact() {
  const { locale, t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${site.contact.email}`;
    }
  };

  const channels = [
    { label: t.contact.linkedin, value: "Lia Lima", href: site.socials.linkedin, icon: Linkedin },
    { label: t.contact.github, value: site.socials.github.replace("https://", ""), href: site.socials.github, icon: Github },
    {
      label: t.contact.whatsapp,
      value: site.contact.whatsappDisplay,
      href: site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}` : "",
      icon: MessageCircle,
    },
  ].filter((channel) => channel.href);

  return (
    <section id="contato" className="px-4 pb-28 pt-12 sm:pb-36">
      <div className="glass relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-14 sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[38rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />

        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="hud-label text-accent">05 · {t.contact.kicker}</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-fg sm:text-5xl">{t.contact.title}</h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">{t.contact.text}</p>

            {/* E-mail em destaque: é o canal que recrutador mais usa */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.contact.email}`}
                className="btn-neon inline-flex max-w-full items-center gap-2 break-all rounded-full px-6 py-3.5 text-sm font-semibold text-white sm:text-base"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                {site.contact.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium"
              >
                {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
                {copied ? t.contact.copied : t.contact.copy}
              </button>
            </div>
          </div>

          <ul className="grid gap-3">
            {channels.map(({ label, value, href, icon: Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  <span className="flex items-center gap-4">
                    <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
                    <span>
                      <span className="hud-label block">{label}</span>
                      <span className="mt-1 block text-[15px] text-fg">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-subtle transition group-hover:text-fg" />
                </a>
              </li>
            ))}
            {site.resume && (
              <li>
                <a href={site.resume} download className={cardClass}>
                  <span className="flex items-center gap-4">
                    <FileText aria-hidden="true" className="h-5 w-5 text-accent" />
                    <span className="text-[15px] font-medium text-fg">{t.contact.resume}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-subtle transition group-hover:text-fg" />
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* Freela fica aqui, discreto: o foco desta página é a vaga */}
        <p className="relative mt-12 border-t border-line/10 pt-6 text-sm text-subtle">
          {t.contact.freelaText}{" "}
          <Link href={`/${locale}/freela`} className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline">
            {t.contact.freelaLink}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </p>
      </div>
    </section>
  );
}
