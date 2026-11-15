"use client";

import { Sparkles } from "lucide-react";
import { useQuote } from "./QuoteProvider";

type QuoteButtonProps = {
  label?: string;
  size?: "sm" | "lg";
  className?: string;
};

const sizes = {
  sm: "gap-1.5 px-4 py-2 text-sm",
  lg: "gap-2.5 px-7 py-3.5 text-base",
};

export default function QuoteButton({ label = "Solicitar Orçamento", size = "lg", className = "" }: QuoteButtonProps) {
  const { openQuote } = useQuote();

  return (
    <button
      type="button"
      onClick={openQuote}
      aria-haspopup="dialog"
      className={`btn-neon inline-flex items-center justify-center rounded-full font-semibold text-white ${sizes[size]} ${className}`}
    >
      <Sparkles aria-hidden="true" className={size === "lg" ? "h-[18px] w-[18px]" : "h-4 w-4"} />
      {label}
    </button>
  );
}
