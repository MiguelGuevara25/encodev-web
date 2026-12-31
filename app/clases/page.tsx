import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/src/components/Footer";

const title = "Clases y mentoría en desarrollo web — Encodev";
const description =
  "Clases 1 a 1 o grupales para personas y equipos, orientadas a proyectos reales.";
const url = "https://encodev.site/encodev-site/clases/";
const WHATSAPP_URL =
  "https://wa.me/51931130017?text=Hola%20Encodev%2C%20quiero%20informaci%C3%B3n%20sobre%20las%20clases.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["clases de programación Lima", "mentoría en desarrollo web"],
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName: "Encodev",
    title,
    description,
    locale: "es_PE",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function Clases() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-white text-brand-navy selection:bg-brand-orange/20">
      <header className="px-6 md:px-10 py-8 flex justify-between items-center gap-6">
        <span className="font-extrabold text-2xl tracking-tighter">
          ENCODEV.
        </span>
        <Link
          href="/"
          className="text-[10px] font-bold uppercase tracking-[0.2em] hover:text-brand-orange transition-colors"
        >
          ← Volver al inicio
        </Link>
      </header>
      <main className="flex-1 px-6 md:px-10 py-24">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-brand-sky mb-6 flex items-center gap-3">
            <span className="w-12 h-px bg-brand-sky" />
            Clases
          </p>
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] bg-brand-orange/10 text-brand-orange px-3 py-1.5 rounded-full mb-6">
            Próximamente plataforma
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-10 max-w-3xl">
            Clases y mentoría en{" "}
            <span className="text-brand-orange">desarrollo web</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-navy/70 leading-relaxed max-w-2xl mb-12">
            Doy clases 1 a 1 o grupales a personas y equipos, y practicamos con
            proyectos reales. Pronto lanzaré una plataforma con videos,
            ejercicios y seguimiento de tu avance.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange transition-colors duration-300"
          >
            Consultar por WhatsApp
          </a>
        </div>
      </main>
      <Footer isHome={false} />
    </div>
  );
}
