import Link from "next/link";
import { digitalMenu, plans, pricingNote } from "../data";
import QuoteButton from "./QuoteButton";

const Pricing = () => {
  return (
    <section
      id="precios"
      className="px-6 md:px-10 py-20 md:py-28 bg-brand-navy text-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-14">
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-[0.95]">
            Precios <span className="text-brand-orange italic">claros</span>{" "}
            desde el inicio.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`relative flex flex-col rounded-3xl p-8 border transition-colors ${
                p.featured
                  ? "bg-brand-orange text-brand-ink border-brand-orange md:-translate-y-4"
                  : "bg-white/5 border-white/10 hover:border-white/30"
              }`}
            >
              <h3 className="text-3xl font-extrabold tracking-tighter mb-6">
                {p.name}
              </h3>
              <p className="mb-6 text-3xl font-extrabold tracking-tight">
                {p.from && (
                  <span className="block text-sm font-normal tracking-normal mb-1">
                    Desde
                  </span>
                )}
                {p.price}
              </p>
              <p
                className={`text-sm leading-relaxed mb-6 ${p.featured ? "text-brand-ink" : "text-white/80"}`}
              >
                {p.scope}
              </p>
              <ul className="space-y-3 mb-8">
                {p.includes.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm">
                    <span
                      aria-hidden
                      className={`mt-1 w-4 h-4 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        p.featured
                          ? "bg-brand-ink text-white"
                          : "bg-brand-orange text-brand-ink"
                      }`}
                    >
                      ✓
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              {p.optional && (
                <p
                  className={`text-sm leading-relaxed mb-4 pt-6 border-t ${
                    p.featured ? "border-brand-ink/30" : "border-white/10"
                  }`}
                >
                  <span className="font-bold">Opcional:</span> {p.optional}
                </p>
              )}
              <p
                className={`text-sm leading-relaxed mb-8 ${p.featured ? "text-brand-ink" : "text-white/80"}`}
              >
                <span className="font-bold">No incluye:</span> {p.excludes}
              </p>
              <QuoteButton
                service={p.name}
                className={`mt-auto w-full text-center px-5 py-3 rounded-full font-bold transition-colors ${
                  p.featured
                    ? "bg-brand-ink text-white hover:bg-brand-navy"
                    : "bg-brand-orange text-brand-ink hover:bg-white"
                }`}
              />
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm text-white/80 leading-relaxed max-w-xl">
          {pricingNote}
        </p>

        <article className="mt-14 rounded-3xl p-8 md:p-10 border border-white/10 bg-white/5 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h3 className="text-3xl font-extrabold tracking-tighter mb-3">
              {digitalMenu.name} para restaurantes
            </h3>
            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              Incluye panel. {digitalMenu.details}
            </p>
            <Link
              href="/carta-digital"
              className="mt-2 inline-block py-2 font-bold underline decoration-brand-orange decoration-2 underline-offset-4"
            >
              Ver cómo funciona
            </Link>
          </div>
          <div>
            <p className="text-2xl font-extrabold tracking-tight">
              {digitalMenu.monthly}{" "}
              <span className="text-base font-normal text-white/80">o</span>{" "}
              {digitalMenu.yearly}
            </p>
            <p className="mt-2 text-sm text-white/80">
              Más {digitalMenu.activation} de activación. Incluye IGV.
            </p>
          </div>
          <QuoteButton
            service="Carta digital"
            className="shrink-0 text-center px-8 py-3 rounded-full font-bold bg-brand-orange text-brand-ink hover:bg-white transition-colors"
          >
            Pedir mi carta digital
          </QuoteButton>
        </article>
      </div>
    </section>
  );
};

export default Pricing;
