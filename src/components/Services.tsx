import { services } from "../data";

export default function Services() {
  return (
    <section id="servicios" className="px-6 md:px-10 py-32 bg-brand-white">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-sky mb-6 flex items-center gap-3">
          <span className="w-12 h-px bg-brand-sky" />
          Servicios
        </p>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-20 max-w-3xl">
          Soluciones tecnológicas <span className="text-brand-orange">a medida</span> para empresas.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {services.map((s, i) => (
            <div key={s.title} className="space-y-6">
              <div className="text-brand-orange text-4xl font-extrabold font-mono">
                0{i + 1}
              </div>
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="text-brand-navy/60 leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
