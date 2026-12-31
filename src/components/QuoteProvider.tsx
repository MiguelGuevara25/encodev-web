"use client";

import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import QuoteModal from "./QuoteModal";

const QuoteContext = createContext<() => void>(() => {});

/** Devuelve la función que abre la ventana de cotización. */
export const useQuote = () => useContext(QuoteContext);

export default function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openQuote = useCallback(() => setOpen(true), []);
  const closeQuote = useCallback(() => setOpen(false), []);

  return (
    <QuoteContext value={openQuote}>
      {children}
      <QuoteModal open={open} onClose={closeQuote} />
    </QuoteContext>
  );
}
