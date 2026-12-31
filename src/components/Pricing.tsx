import { digitalMenu, plans, pricingNote } from "../data";

const Pricing = () => {
  return (
    <section
      id="precios"
      className="px-6 md:px-10 py-32 bg-brand-navy text-white scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-3xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-orange mb-6 flex items-center gap-3">
            <span className="w-12 h-px bg-brand-orange" />
            Precios
          </p>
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
                  ? "bg-brand-orange text-brand-navy border-brand-orange md:-translate-y-4"
                  : "bg-white/5 border-white/10 hover:border-white/30"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 text-[10px] font-bold uppercase tracking-[0.25em] bg-brand-navy text-brand-orange px-3 py-1.5 rounded-full">
                  Destacada
                </span>
              )}
              <h3 className="text-3xl font-extrabold tracking-tighter mb-6">
                {p.name}
              </h3>
              <p className="mb-6 text-3xl font-extrabold tracking-tight">
                {p.from && (
                  <span className="block font-mono text-[10px] font-normal uppercase tracking-[0.25em] opacity-70 mb-2">
                    Desde
                  </span>
                )}
                {p.price}
              </p>
              <p
                className={`text-sm leading-relaxed mb-6 ${p.featured ? "text-brand-navy" : "text-white/70"}`}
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
                          ? "bg-brand-navy text-brand-orange"
                          : "bg-brand-orange/20 text-brand-orange"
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
                  className={`text-sm leading-relaxed mb-8 pt-6 border-t ${
                    p.featured ? "border-brand-navy/20" : "border-white/10"
                  }`}
                >
                  <span className="font-bold">Opcional:</span> {p.optional}
                </p>
              )}
              <a
                href="#formulario"
                className={`mt-auto w-full text-center px-5 py-3 rounded-full font-bold transition-colors ${
                  p.featured
                    ? "bg-brand-navy text-white hover:bg-brand-navy/80"
                    : "bg-brand-orange text-brand-navy hover:bg-white"
                }`}
              >
                {p.cta}
              </a>
            </article>
          ))}
        </div>

        <p className="mt-10 text-sm text-white/70 leading-relaxed max-w-3xl mx-auto text-center">
          {pricingNote}
        </p>

        <article className="mt-20 rounded-3xl p-8 md:p-10 border border-white/10 bg-white/5 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand-orange mb-3">
              Para restaurantes
            </p>
            <h3 className="text-3xl font-extrabold tracking-tighter mb-3">
              {digitalMenu.name}
            </h3>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              Incluye panel. {digitalMenu.details}
            </p>
          </div>
          <div>
            <p className="text-2xl font-extrabold tracking-tight">
              {digitalMenu.monthly}{" "}
              <span className="text-base font-normal text-white/60">o</span>{" "}
              {digitalMenu.yearly}
            </p>
            <p className="mt-2 text-sm text-white/70">
              Más {digitalMenu.activation} de activación.
            </p>
          </div>
          <a
            href="#formulario"
            className="shrink-0 text-center px-8 py-3 rounded-full font-bold bg-brand-orange text-brand-navy hover:bg-white transition-colors"
          >
            Pedir mi carta digital
          </a>
        </article>
      </div>
    </section>
  );
};

export default Pricing;
