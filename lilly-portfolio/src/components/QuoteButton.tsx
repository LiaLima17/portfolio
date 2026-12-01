"use client";

import { Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuote } from "./QuoteProvider";

type QuoteButtonProps = {
  label?: string;
  size?: "sm" | "lg";
  /** "neon": botão principal com brilho. "ghost": versão discreta, em vidro. */
  variant?: "neon" | "ghost";
  className?: string;
};

const sizes = {
  sm: "gap-1.5 px-4 py-2 text-sm",
  lg: "gap-2.5 px-7 py-3.5 text-base",
};

export default function QuoteButton({ label, size = "lg", variant = "neon", className = "" }: QuoteButtonProps) {
  const { t } = useI18n();
  const { openQuote } = useQuote();

  return (
    <button
      type="button"
      onClick={openQuote}
      aria-haspopup="dialog"
      className={`inline-flex items-center justify-center rounded-full font-semibold ${
        variant === "neon" ? "btn-neon text-white" : "btn-ghost"
      } ${sizes[size]} ${className}`}
    >
      <Sparkles aria-hidden="true" className={size === "lg" ? "h-[18px] w-[18px]" : "h-4 w-4"} />
      {label ?? t.freela.cta}
    </button>
  );
}
