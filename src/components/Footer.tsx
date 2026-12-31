"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "../assets/img/logo_L.webp";

const NAV_LINKS = [
  { hash: "#inicio", label: "Inicio" },
  { hash: "#servicios", label: "Servicios" },
  { hash: "#proyectos", label: "Proyectos" },
  { hash: "#precios", label: "Precios" },
  { hash: "#contacto", label: "Contacto" },
];
const linkClass =
  "inline-block py-1.5 hover:text-brand-orange transition-colors";

export default function Footer({ isHome = true }: { isHome?: boolean }) {
  const WHATSAPP_URL =
    "https://wa.me/51931130017?text=Hola%20Encodev%2C%20quiero%20una%20cotizaci%C3%B3n%20para%20mi%20proyecto.";

  type CtaSource = "hero" | "footer_cta" | "nav";
  function trackCta(channel: "whatsapp", source: CtaSource) {
    const payload = { event: "cta_click", channel, source, ts: Date.now() };
    // dataLayer para GTM / GA4 si está disponible
    const w = window as unknown as { dataLayer?: unknown[] };
    if (Array.isArray(w.dataLayer)) w.dataLayer.push(payload);
  }

  return (
    <footer className="bg-brand-navy text-white px-6 md:px-10 pt-16 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[2fr_1fr_1.5fr] gap-10 mb-16">
          <div>
            <div>
              <Image src={Logo} alt="Logo Encodev" width={160} height={31} />
            </div>
            <p className="text-white/80 mt-4 max-w-sm leading-relaxed">
              Páginas web, cartas digitales para restaurantes y proyectos a medida.
            </p>
          </div>
          <div>
            <p className="font-bold text-white mb-3">
              Navegación
            </p>
            <ul className="grid grid-cols-2 md:block text-white/80">
              {NAV_LINKS.map(({ hash, label }) => (
                <li key={hash}>
                  {isHome ? (
                    <a href={hash} className={linkClass}>
                      {label}
                    </a>
                  ) : (
                    <Link href={`/${hash}`} className={linkClass}>
                      {label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link href="/carta-digital" className={linkClass}>
                  Carta digital
                </Link>
              </li>
              <li>
                <Link href="/clases" className={linkClass}>
                  Clases
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-bold text-white mb-3">
              Contacto
            </p>
            <ul className="text-white/80">
              <li>
                <a
                  href="mailto:encode_dev@hotmail.com"
                  className={linkClass}
                >
                  encode_dev@hotmail.com
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta("whatsapp", "nav")}
                  className={linkClass}
                >
                  WhatsApp: +51 931 130 017
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-white/15 text-sm text-white/75">
          <p>© 2026 Encodev. Todos los derechos reservados.</p>
          <p>
            Lima, Perú
          </p>
        </div>
      </div>
    </footer>
  );
}
