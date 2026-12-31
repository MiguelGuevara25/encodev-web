import Image from "next/image";
import { ProyectoWP } from "../interface";

/** Captura del proyecto: la versión de celular en pantallas chicas, si existe. */
export default function ProjectImage({
  project,
  alt,
  eager = false,
  priority = false,
  className = "",
}: {
  project: ProyectoWP;
  alt: string;
  eager?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const { node } = project.camposProyecto.imagenPrincipal;
  return (
    <picture>
      {project.mobileImage && (
        <source media="(max-width: 47.99rem)" srcSet={project.mobileImage} />
      )}
      <Image
        src={node.mediumUrl ?? node.sourceUrl}
        alt={alt}
        width={768}
        height={480}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`w-full ${project.mobileImage ? "aspect-4/5 md:aspect-16/10" : "aspect-16/10"} object-cover object-top ${className}`}
      />
    </picture>
  );
}
