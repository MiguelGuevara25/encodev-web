"use client";

import { ReactNode } from "react";
import { useQuote } from "./QuoteProvider";

/** Abre la ventana de cotización, con el servicio ya elegido si se indica. */
export default function QuoteButton({
  service,
  className,
  children = "Solicitar cotización",
}: {
  service?: string;
  className?: string;
  children?: ReactNode;
}) {
  const openQuote = useQuote();
  return (
    <button
      type="button"
      onClick={() => openQuote(service)}
      className={className}
    >
      {children}
    </button>
  );
}
