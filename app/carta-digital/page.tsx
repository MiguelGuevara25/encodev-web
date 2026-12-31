import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/src/components/Footer";
import JsonLd from "@/src/components/JsonLd";
import ejemplo from "@/src/assets/img/carta-ejemplo.webp";
import { digitalMenu } from "@/src/data";
import { digitalMenuSchema } from "@/src/data/schema";

const title = "Carta digital con QR para restaurantes en Perú | Encodev";
const description =
  "Tus clientes escanean un QR y ven tu carta en su celular. Cambia precios y marca platos agotados desde tu panel. S/29 al mes, más S/99 de activación.";
const url = "https://encodev.site/carta-digital/";
const DEMO_URL = "https://carta-digital-saas.vercel.app/demo";
const WHATSAPP_URL =
  "https://wa.me/51931130017?text=Hola%20Encodev%2C%20quiero%20una%20carta%20digital%20para%20mi%20local.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["carta digital QR", "carta digital para restaurantes"],
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    siteName: "Encodev",
    title,
    description,
    locale: "es_PE",
    images: ["/og-encodev.png"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-encodev.png"],
  },
};

const features = [
  {
    title: "Cambia un precio en el momento",
    text: "Escribes el precio nuevo en tu panel y tus clientes lo ven al abrir o recargar la carta. El QR de la mesa sigue siendo el mismo.",
  },
  {
    title: "Marca los platos agotados",
    text: "Si un plato se acabó, lo apagas en el panel y la carta lo muestra como agotado. Cuando lo vuelvas a tener, lo activas otra vez.",
  },
  {
    title: "Muestra fotos de tus platos",
    text: "Subes la foto desde tu celular y aparece junto al nombre y el precio.",
  },
  {
    title: "Ofrece la carta en inglés",
    text: "Escribes la traducción de tus platos y tus clientes cambian de idioma con un botón.",
  },
];

const steps = [
  {
    title: "Escribe por WhatsApp",
    text: "Indica el nombre de tu restaurante o cafetería y recibe tu acceso al panel.",
  },
  {
    title: "Sube tus platos",
    text: "Pon nombre, precio y foto, y ordénalos en categorías como Entradas o Bebidas.",
  },
  {
    title: "Pon el QR en tus mesas",
    text: "Descárgalo desde el panel e imprímelo. También puedes compartir tu carta con un enlace.",
  },
];

const questions = [
  {
    q: "¿Mis clientes tienen que descargar algo?",
    a: "No. Escanean el QR con la cámara del celular y la carta se abre en el navegador. Solo necesitan internet, con sus datos o con el wifi de tu local.",
  },
  {
    q: "¿Necesito saber de computadoras?",
    a: "No. Escribes el nombre del plato y su precio, y subes una foto. Puedes hacerlo desde tu celular.",
  },
  {
    q: "¿Sirve para una cafetería?",
    a: "Sí. Tú pones los nombres de las categorías: cafés, postres, sánguches o lo que vendas.",
  },
  {
    q: "¿Necesito contratar dominio y hosting?",
    a: "No. Para la carta digital no necesitas contratar ninguno de los dos.",
  },
];

const h2 =
  "text-4xl md:text-6xl font-extrabold tracking-tighter mb-10 md:mb-14 max-w-3xl";
const solidButton =
  "inline-block px-8 py-4 bg-brand-navy text-white font-bold rounded-full hover:bg-brand-orange hover:text-brand-ink transition-colors duration-300";

export default function CartaDigital() {
  return (
    <div className="bg-brand-white text-brand-navy">
      <JsonLd data={digitalMenuSchema} />
      <header className="px-6 md:px-10 py-8 flex justify-between items-center gap-6">
        <span className="font-extrabold text-2xl tracking-tighter">
          ENCODEV.
        </span>
        <Link
          href="/"
          className="py-3 text-sm font-bold hover:text-brand-sky transition-colors"
        >
          ← Volver al inicio
        </Link>
      </header>

      <main>
        <section className="px-6 md:px-10 pt-10 md:pt-14 pb-20 md:pb-28">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1.5fr_1fr] gap-14 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.02] tracking-tighter mb-8">
                Carta digital con QR para tu restaurante
              </h1>
              <p className="text-lg md:text-xl text-brand-navy/80 leading-relaxed max-w-xl mb-6">
                Cambia tus precios desde el celular, sin volver a imprimir la
                carta. Se llama Cartalista y es el servicio de carta digital de
                Encodev para restaurantes y cafeterías.
              </p>
              <p className="text-lg font-bold mb-8">
                {digitalMenu.monthly} o {digitalMenu.yearly}, más{" "}
                {digitalMenu.activation} de activación. Incluye IGV.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={solidButton}
                >
                  Pedir mi carta digital
                </a>
                <a
                  href={DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border border-brand-navy/50 font-bold rounded-full hover:border-brand-navy transition-colors"
                >
                  Ver carta de ejemplo
                </a>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-72">
              <Image
                src={ejemplo}
                alt="Carta digital de un restaurante de ejemplo, con platos, fotos y precios, vista en un celular"
                loading="eager"
                fetchPriority="high"
                className="hero-shot w-full h-auto rounded-2xl border border-brand-navy/20"
              />
              <figcaption className="mt-3 text-sm text-brand-navy/80">
                Carta de un restaurante de ejemplo
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="px-6 md:px-10 py-20 md:py-28 bg-brand-navy text-white">
          <div className="max-w-6xl mx-auto">
            <h2 className={h2}>Tu carta siempre al día</h2>
            <dl className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {features.map((f) => (
                <div key={f.title} className="border-t border-white/25 pt-6">
                  <dt className="text-2xl font-bold mb-3">{f.title}</dt>
                  <dd className="text-white/80 leading-relaxed max-w-md">
                    {f.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="px-6 md:px-10 py-20 md:py-28">
          <div className="max-w-6xl mx-auto">
            <h2 className={h2}>Cómo empezar</h2>
            <ol className="grid md:grid-cols-3 gap-10 md:gap-12">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-brand-navy pt-6">
                  <h3 className="text-2xl font-bold mb-3">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="text-brand-navy/80 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-6 md:px-10 py-20 md:py-28 border-t border-brand-navy/10">
          <div className="max-w-6xl mx-auto">
            <h2 className={h2}>Preguntas frecuentes</h2>
            <dl className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              {questions.map((f) => (
                <div key={f.q}>
                  <dt className="text-xl font-bold mb-2">{f.q}</dt>
                  <dd className="text-brand-navy/80 leading-relaxed max-w-md">
                    {f.a}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={solidButton}
              >
                Pedir mi carta digital
              </a>
              <p className="text-brand-navy/80">
                Se paga al mes o al año por transferencia, Yape o Plin.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer isHome={false} />
    </div>
  );
}
