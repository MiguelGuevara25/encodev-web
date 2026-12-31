"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import QuoteModal from "./QuoteModal";
import { TRUST_METRICS } from "../data";
import { ProyectoWP } from "../interface";

export default function Hero({ featured }: { featured?: ProyectoWP }) {
  const [open, setOpen] = useState(false);
  const closeModal = useCallback(() => setOpen(false), []);
  const project = featured?.camposProyecto;

  return (
    <>
      <header
        id="inicio"
        className="md:min-h-screen flex flex-col justify-center px-6 md:px-10 pt-32 pb-16 md:pb-20"
      >
        <div className="max-w-6xl mx-auto w-full">
          <p className="text-base font-bold text-brand-navy/80 mb-5">
            Páginas web para negocios en Lima y todo el Perú
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[6rem] font-extrabold leading-[0.95] tracking-tighter mb-10">
            La página web de tu negocio,{" "}
            <span className="text-brand-orange">desde S/650</span>
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg md:text-xl text-brand-navy/80 max-w-lg leading-relaxed mb-8">
                Encodev también hace cartas digitales para restaurantes, tiendas
                virtuales y sistemas a medida. Hablas directamente con quien
                hace tu proyecto.
              </p>
              <div className="flex flex-wrap gap-4">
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
            {project && (
              <figure>
                <a
                  href={project.urlProyecto}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-shot block overflow-hidden rounded-2xl border border-brand-navy/15"
                >
                  <Image
                    src={
                      project.imagenPrincipal.node.mediumUrl ??
                      project.imagenPrincipal.node.sourceUrl
                    }
                    alt={`Página web de ${project.nombreCliente} (se abre en otra pestaña)`}
                    width={768}
                    height={480}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full aspect-16/10 object-cover object-top"
                  />
                </a>
                <figcaption className="mt-3 text-sm text-brand-navy/80">
                  Página hecha para {project.nombreCliente}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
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
