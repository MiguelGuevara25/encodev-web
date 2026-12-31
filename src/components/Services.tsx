import Image from "next/image";
import Link from "next/link";
import { services } from "../data";
import ejemplo from "../assets/img/carta-ejemplo.webp";
import { ProyectoWP } from "../interface";
import ProjectImage from "./ProjectImage";
import QuoteButton from "./QuoteButton";

const linkClass =
  "inline-block py-2.5 font-bold underline decoration-brand-orange decoration-2 underline-offset-4";

export default function Services({ example }: { example?: ProyectoWP }) {
  const [web, carta, custom] = services;

  return (
    <section id="servicios" className="px-6 md:px-10 py-20 md:py-28 bg-brand-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-12 md:mb-16 max-w-3xl">
          Servicios para tu negocio
        </h2>
        <div className="grid md:grid-cols-12 gap-14 md:gap-12">
          <div className="md:col-span-7">
            {example && (
              <ProjectImage
                project={example}
                alt={`Página web de ${example.camposProyecto.nombreCliente}`}
                className="mb-6 rounded-2xl border border-brand-navy/15"
              />
            )}
            <h3 className="text-2xl md:text-3xl font-bold mb-3">{web.title}</h3>
            <p className="text-brand-navy/80 leading-relaxed max-w-xl">
              {web.description}
            </p>
            <a href="#proyectos" className={`mt-2 ${linkClass}`}>
              Ver trabajos realizados
            </a>
          </div>

          <div className="md:col-span-5 space-y-14 md:space-y-12">
            <div className="grid grid-cols-[7rem_1fr] gap-6 items-start">
              <Image
                src={ejemplo}
                alt="Carta digital de un restaurante de ejemplo, vista en un celular"
                className="w-full h-auto rounded-xl border border-brand-navy/20"
              />
              <div>
                <h3 className="text-2xl font-bold mb-3">{carta.title}</h3>
                <p className="text-brand-navy/80 leading-relaxed">
                  {carta.description}
                </p>
                <Link href="/carta-digital" className={`mt-2 ${linkClass}`}>
                  Ver la carta digital
                </Link>
              </div>
            </div>
            <div className="border-t border-brand-navy/25 pt-10">
              <h3 className="text-2xl font-bold mb-3">{custom.title}</h3>
              <p className="text-brand-navy/80 leading-relaxed">
                {custom.description}
              </p>
              <QuoteButton
                service="Proyecto a medida"
                className={`mt-2 ${linkClass}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
