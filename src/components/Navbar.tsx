"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Logo from "../assets/img/logo_L.webp";
import QuoteModal from "./QuoteModal";

const LINKS = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#precios", label: "Precios" },
  // Secciones ocultas por ahora:
  // { href: "#ia", label: "IA" },
  // { href: "#testimonios", label: "Testimonios" },
  { href: "#faq", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      buttonRef.current?.focus();
    };
    // Al pasar a pantalla grande el menú móvil deja de existir
    const desktop = window.matchMedia("(min-width: 64rem)");
    const overflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Principal"
        className="fixed top-0 w-full z-50 h-18 px-6 md:px-10 flex justify-between items-center bg-brand-navy text-white border-b border-white/15"
      >
        <a href="#inicio" onClick={() => setOpen(false)} className="py-3">
          <Image
            src={Logo}
            alt="Encodev, ir al inicio"
            width={160}
            height={31}
            loading="eager"
            className="w-36 h-auto"
          />
        </a>
        <div className="hidden lg:flex items-center gap-8 text-sm font-bold">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="py-3 hover:text-brand-orange transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="px-6 py-3 rounded-full bg-brand-orange text-brand-ink hover:bg-white transition-colors"
          >
            Solicitar cotización
          </button>
        </div>
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="lg:hidden -mr-3 w-12 h-12 flex items-center justify-center text-white"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden
          >
            <path
              d="M3 9h20"
              className={`menu-line ${open ? "translate-y-1 rotate-45" : ""}`}
            />
            <path
              d="M3 17h20"
              className={`menu-line ${open ? "-translate-y-1 -rotate-45" : ""}`}
            />
          </svg>
        </button>
      </nav>

      <div
        id="menu-movil"
        inert={!open}
        className={`menu-panel lg:hidden fixed inset-0 z-40 bg-brand-navy text-white px-6 pt-28 pb-10 overflow-y-auto ${
          open ? "menu-panel-open" : ""
        }`}
      >
        <ul>
          {LINKS.map((l) => (
            <li key={l.href} className="border-b border-white/15">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-5 text-3xl font-extrabold tracking-tight"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setQuoteOpen(true);
          }}
          className="mt-8 w-full px-8 py-4 rounded-full bg-brand-orange text-brand-ink font-bold"
        >
          Solicitar cotización
        </button>
      </div>

      <QuoteModal open={quoteOpen} onClose={closeQuote} />
    </>
  );
}
