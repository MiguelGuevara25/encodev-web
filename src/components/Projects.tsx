import Image from "next/image";
import { getProjects } from "../libs/wp";
import ProjectsCarousel from "./ProjectsCarousel";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <section id="proyectos" className="py-20 md:py-28 bg-brand-navy">
      <ProjectsCarousel
        heading={
          <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter">
            Trabajos realizados
          </h2>
        }
      >
        {projects.map((p) => {
          const {
            imagenPrincipal: { node },
            nombreCliente,
            tipoProyecto,
            descripcionCorta,
            fechaEntrega,
            urlProyecto,
          } = p.camposProyecto;

          return (
            <li
              key={p.id}
              className="group relative snap-start shrink-0 w-[85%] sm:w-[70%] md:w-[55%] lg:w-[42%] max-w-xl"
            >
              <div className="overflow-hidden rounded-2xl mb-6 bg-white/10">
                <Image
                  src={node.mediumUrl ?? node.sourceUrl}
                  alt={`${node.altText}`}
                  width={768}
                  height={480}
                  loading="lazy"
                  className="w-full aspect-16/10 object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">
                {nombreCliente}
              </h3>
              <p className="text-white/75 text-sm mb-3">
                {tipoProyecto[0]}, {fechaEntrega?.substring(0, 4)}
              </p>
              <p className="text-white/75 leading-relaxed max-w-md mb-4">
                {descripcionCorta}
              </p>
              {urlProyecto && (
                <a
                  href={urlProyecto}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 font-bold text-white underline decoration-brand-orange decoration-2 underline-offset-4 after:absolute after:inset-0"
                >
                  Ver página
                  <span className="sr-only">
                    {" "}
                    de {nombreCliente} (se abre en otra pestaña)
                  </span>
                </a>
              )}
            </li>
          );
        })}
      </ProjectsCarousel>
    </section>
  );
}
