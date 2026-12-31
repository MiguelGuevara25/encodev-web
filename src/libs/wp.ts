import { existsSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import axios from "axios";
import { ProyectoWP } from "../interface";

const WP_GRAPHQL_URL = "https://admin.encodev.site/graphql";

async function fetchWP(query: string) {
  try {
    const { data } = await axios.post(
      WP_GRAPHQL_URL,
      { query },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      },
    );

    return data?.data ?? null;
  } catch (error) {
    console.error("Error conectando con WordPress:", error);
    return null;
  }
}

// Captura en celular: public/proyectos-celular/<nombre-del-cliente>.webp
function withMobileImage(project: ProyectoWP): ProyectoWP {
  const slug = project.camposProyecto.nombreCliente
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-");
  const file = path.join("proyectos-celular", `${slug}.webp`);
  if (!existsSync(path.join(process.cwd(), "public", file))) return project;
  return { ...project, mobileImage: `/encodev-site/proyectos-celular/${slug}.webp` };
}

// Usa la versión liviana que crea scripts/project-images.mjs, si existe
function withLightImage(project: ProyectoWP) {
  const { node } = project.camposProyecto.imagenPrincipal;
  const file = `${path.parse(new URL(node.sourceUrl).pathname).name}.webp`;
  if (existsSync(path.join(process.cwd(), "public", "proyectos", file))) {
    node.mediumUrl = `/encodev-site/proyectos/${file}`;
  }
  return project;
}

// cache: la portada y la lista comparten una sola consulta a WordPress
export const getProjects = cache(async () => {
  const query = `
    query GetProyectos {
      proyectos {
        nodes {
          id
          camposProyecto {
            nombreCliente
            tipoProyecto
            descripcionCorta
            imagenPrincipal {
              node {
                sourceUrl
                mediumUrl: sourceUrl(size: MEDIUM_LARGE)
                altText
              }
            }
            urlProyecto
            fechaEntrega
          }
        }
      }
    }
  `;

  const { proyectos } = await fetchWP(query);
  const nodes: ProyectoWP[] = proyectos?.nodes ?? [];

  // "Finanzas" ya no se muestra, aunque siga publicado en WordPress.
  return nodes
    .filter((p) => p.camposProyecto.nombreCliente !== "Finanzas")
    .map(withLightImage)
    .map(withMobileImage);
});

export const getTestimonials = async () => {
  const query = `
    query GetTestimonios {
      testimonios {
        nodes {
          id
          camposTestimonios {
            nombreCliente
            cargoCliente
            empresaCliente
            descripcion
            testimonio
            resultadoClave
            valoracion
            fotoCliente {
              node {
                sourceUrl
                altText
              }
            }
          }
        }
      }
    }
  `;

  const { testimonios } = await fetchWP(query);
  return testimonios?.nodes ?? [];
};
