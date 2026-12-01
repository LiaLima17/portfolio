"use client";

import {
  ArrowRight,
  Bot,
  Briefcase,
  Copy,
  FileText,
  FolderKanban,
  Github,
  Home,
  Languages,
  Linkedin,
  Mail,
  Search,
  SunMoon,
  Telescope,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { swapLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { sections, site } from "@/lib/site";
import { toggleTheme } from "@/lib/theme";
import { rememberLocale } from "./LanguageToggle";
import { OPEN_STELLA_EVENT } from "./Stella";

/** O botão "⌘K" do cabeçalho abre a paleta disparando este evento. */
export const OPEN_PALETTE_EVENT = "palette:open";

type Item = {
  id: string;
  group: "sections" | "pages" | "actions";
  label: string;
  icon: LucideIcon;
  run: () => void;
};

const sectionIcons: Record<string, LucideIcon> = {
  sobre: User,
  projetos: FolderKanban,
  skills: Wrench,
  experiencia: Briefcase,
  contato: Mail,
};

/**
 * Navegação rápida (Ctrl+K ou ⌘K): seções, páginas e ações em uma busca só.
 * Setas para escolher, Enter para abrir, Esc para fechar.
 */
export default function CommandPalette() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Atalho de teclado + evento do botão do cabeçalho.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  // Ao abrir: limpa a busca, foca o campo e trava o scroll da página.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const external = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
    const nextLocale = locale === "pt" ? "en" : "pt";

    const list: Item[] = [
      ...sections.map((section) => ({
        id: `section-${section.id}`,
        group: "sections" as const,
        label: t.nav[section.navKey],
        icon: sectionIcons[section.id] ?? ArrowRight,
        run: go(`/${locale}#${section.id}`),
      })),
      { id: "page-home", group: "pages", label: t.palette.home, icon: Home, run: go(`/${locale}`) },
      { id: "page-stellaris", group: "pages", label: t.palette.caseStellaris, icon: Telescope, run: go(`/${locale}/projetos/stellaris`) },
      { id: "page-freela", group: "pages", label: t.nav.freela, icon: Briefcase, run: go(`/${locale}/freela`) },
      { id: "action-theme", group: "actions", label: t.palette.toggleTheme, icon: SunMoon, run: () => toggleTheme() },
      {
        id: "action-language",
        group: "actions",
        label: t.palette.switchLanguage,
        icon: Languages,
        run: () => {
          rememberLocale(nextLocale);
          router.push(swapLocale(pathname, nextLocale));
        },
      },
      {
        id: "action-stella",
        group: "actions",
        label: t.palette.askStella,
        icon: Bot,
        run: () => window.dispatchEvent(new Event(OPEN_STELLA_EVENT)),
      },
      {
        id: "action-email",
        group: "actions",
        label: `${t.palette.copyEmail} (${site.contact.email})`,
        icon: Copy,
        run: () => void navigator.clipboard?.writeText(site.contact.email).catch(() => undefined),
      },
      { id: "action-github", group: "actions", label: t.palette.openGithub, icon: Github, run: external(site.socials.github) },
      { id: "action-linkedin", group: "actions", label: t.palette.openLinkedin, icon: Linkedin, run: external(site.socials.linkedin) },
    ];

    if (site.resume) {
      list.push({ id: "action-resume", group: "actions", label: t.palette.resume, icon: FileText, run: external(site.resume) });
    }
    return list;
  }, [locale, pathname, router, t]);

  // Busca sem diferenciar maiúsculas e acentos ("experiencia" acha "Experiência").
  const normalize = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const filtered = items.filter((item) => normalize(item.label).includes(normalize(query.trim())));

  const run = (item: Item | undefined) => {
    if (!item) return;
    setOpen(false);
    item.run();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") setOpen(false);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => (current + 1) % Math.max(filtered.length, 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => (current - 1 + filtered.length) % Math.max(filtered.length, 1));
    }
    if (event.key === "Enter") {
      event.preventDefault();
      run(filtered[active]);
    }
  };

  if (!open) return null;

  const groups = (["sections", "pages", "actions"] as const)
    .map((group) => ({ group, items: filtered.filter((item) => item.group === group) }))
    .filter(({ items: groupItems }) => groupItems.length > 0);

  return (
    <div
      className="fixed inset-0 z-[55] flex animate-fade-in items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.palette.title}
        onKeyDown={onKeyDown}
        className="glass w-full max-w-lg animate-modal-in overflow-hidden rounded-2xl bg-surface/95"
      >
        <div className="flex items-center gap-3 border-b border-line/10 px-4">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-subtle" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder={t.palette.placeholder}
            aria-label={t.palette.placeholder}
            aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
            aria-controls="palette-list"
            className="h-14 w-full bg-transparent text-[15px] text-fg placeholder:text-subtle focus:outline-none"
          />
          <kbd className="rounded-md border border-line/15 px-1.5 py-0.5 text-[10px] text-subtle">Esc</kbd>
        </div>

        <div id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && <p className="px-3 py-8 text-center text-sm text-subtle">{t.palette.empty}</p>}

          {groups.map(({ group, items: groupItems }) => (
            <div key={group} className="mb-1">
              <p className="hud-label px-3 pb-1 pt-3">{t.palette.groups[group]}</p>
              {groupItems.map((item) => {
                const index = filtered.indexOf(item);
                const Icon = item.icon;
                const selected = index === active;
                return (
                  <button
                    key={item.id}
                    id={`palette-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => run(item)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      selected ? "bg-accent/15 text-fg" : "text-muted"
                    }`}
                  >
                    <Icon aria-hidden="true" className={`h-4 w-4 shrink-0 ${selected ? "text-accent" : "text-subtle"}`} />
                    <span className="flex-1 truncate">{item.label}</span>
                    {selected && <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-accent" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <p className="border-t border-line/10 px-4 py-2.5 text-[11px] text-subtle">{t.palette.hint}</p>
      </div>
    </div>
  );
}
