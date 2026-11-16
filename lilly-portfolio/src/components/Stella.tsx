"use client";

import { ArrowUpRight, Check, Copy, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/**
 * Stella, a IA de bordo: orbe flutuante + chat.
 * Conversa com a rota /api/stella (a chave da IA fica só no servidor).
 */

type Message = {
  role: "user" | "assistant";
  content: string;
  orcamento?: string | null;
};

const GREETING: Message = {
  role: "assistant",
  content: `Olá, viajante. Sou a Stella, a IA de bordo da ${site.name}. Quer conhecer os projetos ou pedir um orçamento?`,
};

const SUGGESTIONS = [`Quem é a ${site.name}?`, "Ver projetos", "Pedir orçamento"];
const LOST_SIGNAL = "Perdi o sinal por um instante. Tente de novo.";

const actionClass =
  "inline-flex items-center gap-1.5 rounded-full bg-sky-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-300";

function quoteText(summary: string) {
  return `Olá, ${site.name}! Vim pelo seu portfólio e quero um orçamento.\n\n${summary.replace(/\s*\|\s*/g, "\n")}`;
}

/** Botão que leva o resumo do orçamento para o canal configurado em src/lib/site.ts. */
function QuoteAction({ summary }: { summary: string }) {
  const [copied, setCopied] = useState(false);
  const text = quoteText(summary);
  const { whatsapp, email } = site.contact;

  if (whatsapp) {
    return (
      <a
        href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={actionClass}
      >
        Enviar pelo WhatsApp
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    );
  }

  if (email) {
    return (
      <a
        href={`mailto:${email}?subject=${encodeURIComponent("Orçamento pelo portfólio")}&body=${encodeURIComponent(text)}`}
        className={actionClass}
      >
        Enviar por e-mail
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    );
  }

  // Sem WhatsApp/e-mail configurados: copia o resumo para colar na DM do Instagram.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={copy} className={actionClass}>
        {copied ? (
          <Check aria-hidden="true" className="h-3.5 w-3.5" />
        ) : (
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
        )}
        {copied ? "Copiado" : "Copiar resumo"}
      </button>
      <a
        href={site.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs font-medium text-sky-200 underline-offset-4 hover:underline"
      >
        Abrir Instagram
        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

export default function Stella() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [nudge, setNudge] = useState(false);
  const opened = useRef(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
  }, []);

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
        // A saudação inicial é fixa, então não precisa ir para o modelo.
        body: JSON.stringify({
          messages: next.slice(1).map((message) => ({ role: message.role, content: message.content })),
        }),
      });
      const data: { reply?: string; navigate?: string | null; orcamento?: string | null } = await response.json();

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply || LOST_SIGNAL, orcamento: data.orcamento ?? null },
      ]);

      if (data.navigate) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(data.navigate)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    } catch {
      setMessages((current) => [...current, { role: "assistant", content: LOST_SIGNAL }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-observatory-hide className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <section
          role="dialog"
          aria-label="Chat com a Stella"
          className="glass flex h-[min(520px,calc(100svh-7.5rem))] w-[min(370px,calc(100vw-2rem))] animate-modal-in flex-col overflow-hidden rounded-3xl bg-[#0a0a18]/85 backdrop-blur-xl"
        >
          <header className="relative flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent"
            />
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/25 to-violet-500/25 text-sky-200">
                <Sparkles aria-hidden="true" className="h-4 w-4" />
              </span>
              <div>
                <p className="font-semibold leading-tight tracking-tight text-white">Stella</p>
                <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-sky-300/90">IA de bordo</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar chat"
              className="rounded-full border border-white/10 bg-white/[0.04] p-2 text-slate-300 transition hover:border-white/25 hover:text-white"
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
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2.5 text-sm leading-relaxed text-white"
                      : "max-w-[85%] rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100"
                  }
                >
                  <p className="whitespace-pre-wrap break-words">{message.content}</p>

                  {message.orcamento && (
                    <div className="mt-3 border-t border-white/10 pt-3">
                      <p className="mb-3 whitespace-pre-wrap break-words text-xs leading-relaxed text-sky-100/90">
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
                <p className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm text-slate-300">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5 animate-pulse text-sky-300" />
                  calculando rota...
                </p>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => send(suggestion)}
                    className="rounded-full border border-sky-400/30 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:border-sky-300 hover:bg-sky-400/10"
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
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              placeholder="Enviar transmissão..."
              aria-label="Mensagem para a Stella"
              className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-slate-400 transition focus:border-violet-400/60 focus:outline-none focus:ring-2 focus:ring-violet-500/25"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Enviar"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white transition hover:brightness-125 disabled:opacity-40"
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
          className="max-w-[240px] animate-modal-in rounded-2xl rounded-br-md border border-sky-300/25 bg-[#0a0a18]/90 px-4 py-3 text-left text-sm leading-relaxed text-slate-100 shadow-[0_0_30px_rgba(56,189,248,0.2)] transition hover:border-sky-300/50"
        >
          Quer saber mais sobre algum projeto? Eu te conto.
        </button>
      )}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Fechar a Stella" : "Falar com a Stella, a IA de bordo"}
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
