import Link from "next/link";
import { services } from "../data";

export default function Services() {
  return (
    <section id="servicios" className="px-6 md:px-10 py-20 md:py-28 bg-brand-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-12 md:mb-16 max-w-3xl">
          Servicios para tu negocio
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {services.map((s) => (
            <div key={s.title} className="space-y-4 border-t-2 border-brand-navy pt-6">
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="text-brand-navy/80 leading-relaxed">
                {s.description}
              </p>
              {s.href && (
                <Link
                  href={s.href}
                  className="inline-block py-2 font-bold underline decoration-brand-orange decoration-2 underline-offset-4"
                >
                  {s.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
