"use client";

import { ArrowUpRight, Send, Sparkles, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { pages, site, whatsappLink } from "@/lib/site";

/**
 * Stella, a IA de bordo: orbe flutuante + chat.
 * Conversa com a rota /api/stella (a chave da IA fica só no servidor).
 * Sabe em que idioma e em que página o visitante está, e pode levá-lo a outras seções e páginas.
 */

/** Outros componentes abrem a Stella disparando este evento (ex.: navegação rápida Ctrl+K). */
export const OPEN_STELLA_EVENT = "stella:open";

type Message = {
  role: "user" | "assistant";
  content: string;
  orcamento?: string | null;
};

const actionClass =
  "inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-bg transition hover:brightness-110";

/** Botão que leva o resumo do orçamento para o WhatsApp (ou e-mail). */
function QuoteAction({ summary }: { summary: string }) {
  const { t } = useI18n();
  const text = `${t.stella.quoteGreeting}\n\n${summary.replace(/\s*\|\s*/g, "\n")}`;

  if (site.contact.whatsapp) {
    return (
      <a href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" className={actionClass}>
        {t.stella.sendWhatsapp}
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    );
  }

  return (
    <a
      href={`mailto:${site.contact.email}?subject=${encodeURIComponent(t.stella.quoteSubject)}&body=${encodeURIComponent(text)}`}
      className={actionClass}
    >
      {t.stella.sendEmail}
      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
    </a>
  );
}

export default function Stella() {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();

  const greeting: Message = { role: "assistant", content: t.stella.greeting };
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [nudge, setNudge] = useState(false);
  const opened = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Trocou de idioma: recomeça a conversa no idioma novo.
  useEffect(() => {
    setMessages([{ role: "assistant", content: t.stella.greeting }]);
  }, [t.stella.greeting]);

  // Abre quando outro componente pedir.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_STELLA_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_STELLA_EVENT, onOpen);
  }, []);

  // Stella proativa: se a pessoa ficar um tempo nos projetos sem abrir o chat, ela oferece ajuda (uma vez).
  useEffect(() => {
    const target = document.getElementById("projetos");
    if (!target) return;
    let timer = 0;
    let hide = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        if (!entry.isIntersecting || opened.current) return;
        timer = window.setTimeout(() => {
          if (opened.current) return;
          opened.current = true; // não repete nesta visita
          setNudge(true);
          hide = window.setTimeout(() => setNudge(false), 12000);
          observer.disconnect();
        }, 15000);
      },
      { threshold: 0.25 },
    );
    observer.observe(target);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(hide);
    };
  }, [pathname]);

  // Mantém a última mensagem à vista.
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, loading, open]);

  // Foca o campo ao abrir; Esc fecha.
  useEffect(() => {
    if (!open) return;
    opened.current = true;
    setNudge(false);
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /** Leva o visitante para uma seção (na página inicial) ou para outra página. */
  const navigate = (target: string) => {
    const page = pages.find((item) => item.id === target);
    if (page) {
      router.push(`/${locale}${page.path}`);
      return;
    }
    const section = document.getElementById(target);
    if (section) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    } else {
      router.push(`/${locale}#${target}`);
    }
  };

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;

    const next: Message[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/stella", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang: locale,
          page: pathname,
          // A saudação inicial é fixa, então não precisa ir para o modelo.
          messages: next.slice(1).map((message) => ({ role: message.role, content: message.content })),
        }),
      });
      const data: { reply?: string; navigate?: string | null; orcamento?: string | null } = await response.json();

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply || t.stella.lostSignal, orcamento: data.orcamento ?? null },
      ]);

      if (data.navigate) navigate(data.navigate);
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: t.stella.lostSignal }]);
    } finally {
      setLoading(false);
    }
  };

  // Na página do Stellaris, a primeira sugestão é sobre o próprio app.
  const suggestions = pathname.includes("/projetos/stellaris")
    ? [t.stella.caseSuggestion, ...t.stella.suggestions.slice(1)]
    : t.stella.suggestions;

  return (
    <div data-observatory-hide className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          role="dialog"
          aria-label={t.stella.dialog}
          className="glass flex h-[min(520px,calc(100svh-7.5rem))] w-[min(370px,calc(100vw-2rem))] animate-modal-in flex-col overflow-hidden rounded-3xl bg-surface/90 backdrop-blur-xl"
        >
          <header className="relative flex items-center justify-between gap-3 border-b border-line/10 px-5 py-3.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line/10 bg-gradient-to-br from-accent/25 to-accent-2/25 text-accent">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <p className="font-semibold leading-tight tracking-tight text-fg">Stella</p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-accent">{t.stella.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.stella.closeChat}
              className="rounded-full border border-line/10 bg-line/[0.04] p-2 text-muted transition hover:border-line/25 hover:text-fg"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </header>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <div key={index} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    message.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-2.5 text-sm leading-relaxed text-white"
                      : "max-w-[85%] rounded-2xl rounded-bl-md border border-line/10 bg-line/[0.05] px-3.5 py-2.5 text-sm leading-relaxed text-fg"
                  }
                >
                  <p className="whitespace-pre-wrap break-words">{message.content}</p>

                  {message.orcamento && (
                    <div className="mt-3 border-t border-line/10 pt-3">
                      <p className="mb-3 whitespace-pre-wrap break-words text-xs leading-relaxed text-muted">
                        {message.orcamento.replace(/\s*\|\s*/g, "\n")}
                      </p>
                      <QuoteAction summary={message.orcamento} />
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <p className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-line/10 bg-line/[0.05] px-3.5 py-2.5 text-sm text-muted">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5 animate-pulse text-accent" />
                  {t.stella.thinking}
                </p>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => send(suggestion)}
                    className="rounded-full border border-accent/30 px-3 py-1.5 text-xs font-medium text-accent transition hover:border-accent hover:bg-accent/10"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-line/10 p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder={t.stella.placeholder}
              aria-label={t.stella.inputLabel}
              className="min-w-0 flex-1 rounded-full border border-line/10 bg-line/[0.04] px-4 py-2.5 text-sm text-fg placeholder:text-subtle transition focus:border-accent-2/60 focus:outline-none focus:ring-2 focus:ring-accent-2/25"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.stella.send}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white transition hover:brightness-125 disabled:opacity-40"
            >
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      {nudge && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="max-w-[240px] animate-modal-in rounded-2xl rounded-br-md border border-accent/25 bg-surface/90 px-4 py-3 text-left text-sm leading-relaxed text-fg shadow-[0_0_30px_rgb(var(--accent)/0.2)] backdrop-blur-md transition hover:border-accent/50"
        >
          {t.stella.nudge}
        </button>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? t.stella.closeStella : t.stella.open}
        aria-expanded={open}
        className="btn-neon group relative flex h-14 w-14 items-center justify-center rounded-full text-white"
      >
        {open ? (
          <X aria-hidden="true" className="h-5 w-5" />
        ) : (
          <Sparkles aria-hidden="true" className="h-6 w-6 transition duration-300 group-hover:rotate-12" />
        )}
      </button>
    </div>
  );
}
