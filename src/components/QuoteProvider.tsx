"use client";

import { createContext, ReactNode, useCallback, useContext, useState } from "react";
import QuoteModal from "./QuoteModal";

const QuoteContext = createContext<(service?: string) => void>(() => {});

/** Devuelve la función que abre la ventana de cotización. */
export const useQuote = () => useContext(QuoteContext);

export default function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState<string>();
  const openQuote = useCallback((chosen?: string) => {
    setService(chosen);
    setOpen(true);
  }, []);
  const closeQuote = useCallback(() => setOpen(false), []);

  return (
    <QuoteContext value={openQuote}>
      {children}
      <QuoteModal open={open} service={service} onClose={closeQuote} />
    </QuoteContext>
  );
}
