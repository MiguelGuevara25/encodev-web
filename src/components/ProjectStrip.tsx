"use client";

import { useState } from "react";
import { ProyectoWP } from "../interface";
import ProjectImage from "./ProjectImage";

export default function ProjectStrip({ projects }: { projects: ProyectoWP[] }) {
  const [paused, setPaused] = useState(false);

  // La segunda copia solo sirve para que el movimiento no tenga cortes
  const row = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={`flex shrink-0 gap-5 pr-5 ${copy ? "strip-copy" : ""}`}
    >
      {projects.map((project, i) => {
        const name = project.camposProyecto.nombreCliente;
        return (
          <li key={project.id} className="w-44 md:w-[max(18rem,28vw)] shrink-0">
            <ProjectImage
              project={project}
              alt={copy ? "" : `Página web de ${name}`}
              eager={!copy && i < 2}
              priority={!copy && i === 0}
              className="rounded-2xl border border-brand-navy/15"
            />
            <p className="mt-3 text-sm text-brand-navy/80">{name}</p>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div>
      <div className="strip overflow-hidden">
        <div className={`strip-track flex w-max ${paused ? "strip-paused" : ""}`}>
          {row(false)}
          {row(true)}
        </div>
      </div>
      <div className="strip-control px-6 md:px-10">
        <div className="max-w-6xl mx-auto flex">
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            className="flex items-center gap-2 py-3 text-sm font-bold text-brand-navy/80 hover:text-brand-navy"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
              <path d={paused ? "M3 1l10 6-10 6z" : "M2 1h3.5v12H2zM8.5 1H12v12H8.5z"} />
            </svg>
            {paused ? "Mover trabajos" : "Pausar movimiento"}
          </button>
        </div>
      </div>
    </div>
  );
}
