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
      className="bg-brand-white text-brand-navy px-6 md:px-10 py-20 md:py-28 border-t border-brand-navy/10"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-6 leading-[0.9]">
          Escribe{" "}
          por WhatsApp
        </h2>
        <p className="text-lg md:text-xl text-brand-navy/80 max-w-2xl mb-8 leading-relaxed">
          Cuenta qué negocio tienes y qué necesitas. Recibes un presupuesto en
          menos de 48 h.
        </p>

        <div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCta("whatsapp", "footer_cta")}
            data-cta="whatsapp"
            className="group flex w-full md:max-w-md items-center justify-between px-8 py-6 bg-brand-orange text-brand-ink font-bold rounded-2xl hover:bg-brand-navy hover:text-brand-white transition-colors"
          >
            <span className="flex flex-col items-start">
              <span className="text-sm font-normal">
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
