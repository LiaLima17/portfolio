"use client";

import { ArrowUpRight, Check, Instagram, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { site } from "@/lib/site";

type Status = "idle" | "sent-direct" | "sent-instagram";

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])';

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-slate-500 transition duration-200 focus:border-violet-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-violet-500/25";

export default function QuoteModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(true);

  // Trava o scroll da página, foca o primeiro campo e devolve o foco ao fechar.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !dialogRef.current) return;

    // Mantém o foco preso dentro do modal.
    const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const lastItem = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      lastItem.focus();
    } else if (!event.shiftKey && document.activeElement === lastItem) {
      event.preventDefault();
      first.focus();
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = `Olá, ${site.name}! Meu nome é ${name.trim()} e gostaria de um orçamento.\n\n${message.trim()}`;
    const { whatsapp, email } = site.contact;

    if (whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
      setStatus("sent-direct");
      return;
    }
    if (email) {
      const subject = encodeURIComponent(`Orçamento — ${name.trim()}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(text)}`;
      setStatus("sent-direct");
      return;
    }

    // Sem WhatsApp/e-mail configurados: copia a mensagem para colar na DM do Instagram.
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
    setStatus("sent-instagram");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="glass relative w-full max-w-md animate-modal-in overflow-hidden rounded-3xl bg-[#0a0a18]/70 p-6 backdrop-blur-xl sm:p-8"
      >
        {/* Brilhos internos */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-violet-600/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-blue-600/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/[0.04] p-2 text-slate-400 transition hover:border-white/25 hover:text-white"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        {status === "idle" ? (
          <div className="relative">
            <p className="hud-label text-violet-300/90">{"// novo contato"}</p>
            <h2 id="quote-title" className="mt-3 pr-8 text-2xl font-semibold leading-tight tracking-tight text-white">
              Deseja entrar em contato para orçamento?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Conte em poucas linhas o que você quer construir. Eu respondo com os próximos passos.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="quote-name" className="hud-label mb-2 block">
                  Nome
                </label>
                <input
                  ref={nameRef}
                  id="quote-name"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Como posso te chamar?"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="quote-message" className="hud-label mb-2 block">
                  Mensagem
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={1200}
                  placeholder="Fale sobre o projeto, prazo e o que você imagina."
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="btn-neon inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white"
              >
                <Send aria-hidden="true" className="h-4 w-4" />
                Enviar mensagem
              </button>
            </form>
          </div>
        ) : (
          <div className="relative py-2 text-center" aria-live="polite">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 shadow-[0_0_30px_rgba(52,211,153,0.25)]">
              <Check aria-hidden="true" className="h-6 w-6" />
            </div>

            {status === "sent-direct" ? (
              <>
                <h2 id="quote-title" className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  Mensagem pronta, {name.trim().split(" ")[0]}.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Abri o aplicativo com o texto preenchido. É só confirmar o envio por lá.
                </p>
              </>
            ) : (
              <>
                <h2 id="quote-title" className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {copied ? "Mensagem copiada" : "Quase lá"}, {name.trim().split(" ")[0]}.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {copied
                    ? "Abra minha DM no Instagram e cole a mensagem para enviar."
                    : "Não consegui copiar automaticamente. Copie o texto abaixo e envie na minha DM do Instagram."}
                </p>
                {!copied && (
                  <p className="mt-4 whitespace-pre-wrap rounded-xl border border-white/10 bg-white/[0.04] p-3 text-left text-sm text-slate-300">
                    {message.trim()}
                  </p>
                )}
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white"
                >
                  <Instagram aria-hidden="true" className="h-4 w-4" />
                  Abrir Instagram
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </>
            )}

            <button type="button" onClick={onClose} className="mt-4 text-sm text-slate-400 underline-offset-4 transition hover:text-white hover:underline">
              Fechar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
