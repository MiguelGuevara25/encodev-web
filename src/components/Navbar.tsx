"use client";

import { useEffect, useRef, useState } from "react";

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
    const desktop = window.matchMedia("(min-width: 48rem)");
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
        className={`fixed top-0 w-full z-50 px-6 md:px-10 py-6 md:py-8 flex justify-between items-center ${
          open ? "" : "mix-blend-difference"
        }`}
      >
        <span className="font-extrabold text-2xl tracking-tighter text-white">
          ENCODEV.
        </span>
        <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-[0.15em] text-white">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-brand-orange transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden -mr-3 w-12 h-12 flex items-center justify-center text-white"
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
        className={`menu-panel md:hidden fixed inset-0 z-40 bg-brand-navy text-white px-6 pt-28 pb-10 overflow-y-auto ${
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
      </div>
    </>
  );
}
