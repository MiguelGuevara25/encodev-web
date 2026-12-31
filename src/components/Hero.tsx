"use client";

import { useCallback, useState } from "react";
import ProjectStrip from "./ProjectStrip";
import QuoteModal from "./QuoteModal";
import { TRUST_METRICS } from "../data";
import { ProyectoWP } from "../interface";

export default function Hero({ projects }: { projects: ProyectoWP[] }) {
  const [open, setOpen] = useState(false);
  const closeModal = useCallback(() => setOpen(false), []);

  return (
    <>
      <header id="inicio" className="pt-28 md:pt-36 pb-10 md:pb-12">
        <div className="px-6 md:px-10">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[6rem] font-extrabold leading-[0.95] tracking-[-0.04em] mb-8">
              La página web de tu negocio,{" "}
              <span className="text-brand-orange">desde S/650</span>
            </h1>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
              <p className="text-lg text-brand-navy/80 max-w-xl leading-relaxed">
                Páginas web para negocios en Lima y todo el Perú. Encodev también
                hace cartas digitales para restaurantes, tiendas virtuales y
                sistemas a medida. Hablas directamente con quien hace tu
                proyecto.
              </p>
              <div className="flex flex-wrap gap-4 shrink-0">
                <button
                  onClick={() => setOpen(true)}
                  className="px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange hover:text-brand-ink transition-colors duration-300"
                >
                  Solicitar cotización
                </button>
                <a
                  href="#precios"
                  className="px-8 py-4 border border-brand-navy/50 font-bold rounded-full hover:border-brand-navy transition-colors"
                >
                  Ver precios
                </a>
              </div>
            </div>
          </div>
        </div>
        {projects.length > 0 && <ProjectStrip projects={projects} />}
      </header>

      <section
        aria-label="Métricas de servicio"
        className="border-y border-brand-navy/10 bg-brand-white"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4">
          {TRUST_METRICS.map((m) => (
            <div
              key={m.label}
              className="py-10 px-4 text-center border-brand-navy/10 [&:nth-child(n+3)]:border-t md:[&:nth-child(n+2)]:border-l md:[&:nth-child(n+3)]:border-t-0 [&:nth-child(even)]:border-l md:[&:nth-child(n)]:pl-6 md:[&:nth-child(n)]:border-l"
            >
              <div className="text-3xl md:text-5xl font-extrabold tracking-tighter text-brand-navy">
                {m.value}
              </div>
              <p className="mt-2 text-sm text-brand-navy/80">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <QuoteModal open={open} onClose={closeModal} />
    </>
  );
}
