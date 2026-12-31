import Link from "next/link";
import { processSteps } from "../data";

export default function Process() {
  return (
    <section
      id="proceso"
      className="px-6 md:px-10 py-20 md:py-28 bg-brand-sky/15"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 md:gap-12 items-start">
        <div className="md:col-span-5 md:sticky md:top-28">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-[0.95] mb-6 text-balance">
            Cómo se trabaja tu proyecto
          </h2>
          <p className="text-brand-navy/80 leading-relaxed max-w-sm">
            Estos pasos son para landing pages, páginas web y proyectos a
            medida. La carta digital es más simple.
          </p>
          <Link
            href="/carta-digital"
            className="mt-2 inline-block py-2 font-bold underline decoration-brand-orange decoration-2 underline-offset-4"
          >
            Ver cómo empezar con la carta digital
          </Link>
        </div>
        <ol className="md:col-span-7">
          {processSteps.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[4rem_1fr] gap-x-4 py-7 border-t border-brand-navy/25 last:border-b"
            >
              <span
                aria-hidden
                className="text-3xl md:text-4xl font-extrabold tracking-tight tabular-nums leading-none"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">{s.title}</h3>
                <p className="text-brand-navy/80 leading-relaxed max-w-lg">
                  {s.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
