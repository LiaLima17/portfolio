"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import QuoteModal from "./QuoteModal";

type QuoteContextValue = {
  openQuote: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

/** Abre o modal de orçamento de qualquer lugar da página. */
export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuote precisa estar dentro de <QuoteProvider>.");
  return context;
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openQuote = useCallback(() => setOpen(true), []);
  const closeQuote = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openQuote }), [openQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      {open && <QuoteModal onClose={closeQuote} />}
    </QuoteContext.Provider>
  );
}
