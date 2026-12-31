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
  return nodes.filter((p) => p.camposProyecto.nombreCliente !== "Finanzas");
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
