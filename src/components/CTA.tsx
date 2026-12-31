"use client";

export default function CTA() {
  const WHATSAPP_URL =
    "https://wa.me/51931130017?text=Hola%20Encodev%2C%20quiero%20un%20presupuesto%20para%20mi%20proyecto.";

  type CtaSource = "hero" | "footer_cta" | "nav";

  function trackCta(channel: "whatsapp", source: CtaSource) {
    const payload = { event: "cta_click", channel, source, ts: Date.now() };
    // dataLayer para GTM / GA4 si está disponible
    const w = window as unknown as { dataLayer?: unknown[] };
    if (Array.isArray(w.dataLayer)) w.dataLayer.push(payload);
  }

  return (
    <section
      id="contacto"
      className="bg-brand-white text-brand-navy px-6 md:px-10 py-32 border-t border-brand-navy/10"
    >
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-sky mb-6 flex items-center gap-3">
          <span className="w-12 h-px bg-brand-sky" />
          Contacto
        </p>
        <h2 className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-10 leading-[0.9]">
          Escríbeme{" "}
          <span className="text-brand-orange italic">por WhatsApp</span>
        </h2>
        <p className="text-lg md:text-xl text-brand-navy/60 max-w-2xl mb-12 leading-relaxed">
          Dime qué negocio tienes y qué necesitas. Te envío un presupuesto en
          menos de 48 h.
        </p>

        <div className="flex justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("whatsapp", "footer_cta")}
            data-cta="whatsapp"
            className="group flex w-full md:max-w-md items-center justify-between px-8 py-6 bg-brand-orange text-brand-white font-bold rounded-2xl hover:bg-brand-navy hover:text-brand-white transition-colors"
          >
            <span className="flex flex-col items-start">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-70">
                Vía WhatsApp
              </span>
              <span className="text-xl">Pedir presupuesto</span>
            </span>
            <span className="text-2xl group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
