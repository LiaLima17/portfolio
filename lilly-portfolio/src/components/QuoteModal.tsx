"use client";

import { Check, Send, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { fmt } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { site, whatsappLink } from "@/lib/site";

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])';

const fieldClass =
  "w-full rounded-xl border border-line/10 bg-line/[0.04] px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition duration-200 focus:border-accent-2/60 focus:bg-line/[0.06] focus:outline-none focus:ring-2 focus:ring-accent-2/25";

/** Formulário de orçamento (freela). Monta a mensagem e abre o WhatsApp (ou o e-mail). */
export default function QuoteModal({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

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

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const from = name.trim();
    const text = `${fmt(t.quote.greeting, { name: site.name, from })}\n\n${message.trim()}`;

    if (site.contact.whatsapp) {
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(fmt(t.quote.subject, { from }));
      window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
    }
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center"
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
        className="glass relative w-full max-w-md animate-modal-in overflow-hidden rounded-3xl bg-surface/90 p-6 backdrop-blur-xl sm:p-8"
      >
        {/* Brilhos internos */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-accent-2/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-accent/20 blur-3xl" />

        <button
          type="button"
          onClick={onClose}
          aria-label={t.quote.close}
          className="absolute right-4 top-4 rounded-full border border-line/10 bg-line/[0.04] p-2 text-subtle transition hover:border-line/25 hover:text-fg"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>

        {!sent ? (
          <div className="relative">
            <p className="hud-label text-accent-2">{t.quote.kicker}</p>
            <h2 id="quote-title" className="mt-3 pr-8 text-2xl font-semibold leading-tight tracking-tight text-fg">
              {t.quote.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-subtle">{t.quote.text}</p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="quote-name" className="hud-label mb-2 block">
                  {t.quote.name}
                </label>
                <input
                  ref={nameRef}
                  id="quote-name"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  placeholder={t.quote.namePlaceholder}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClass}
                />
              </div>

              <div>
                <label htmlFor="quote-message" className="hud-label mb-2 block">
                  {t.quote.message}
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={1200}
                  placeholder={t.quote.messagePlaceholder}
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
                {t.quote.send}
              </button>
            </form>
          </div>
        ) : (
          <div className="relative py-2 text-center" aria-live="polite">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-success/30 bg-success/10 text-success">
              <Check aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 id="quote-title" className="mt-5 text-2xl font-semibold tracking-tight text-fg">
              {fmt(t.quote.readyTitle, { name: name.trim().split(" ")[0] })}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-subtle">{t.quote.readyText}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 text-sm text-subtle underline-offset-4 transition hover:text-fg hover:underline"
            >
              {t.quote.close}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
