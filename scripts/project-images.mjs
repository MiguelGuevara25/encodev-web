// Convierte las capturas de los proyectos (PNG de WordPress) a WebP antes del build.
// Si algo falla, la web usa la imagen original: nunca detiene la publicación.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const WP_GRAPHQL_URL = "https://admin.encodev.site/graphql";
const OUT_DIR = path.resolve("public/proyectos");
const query = `{ proyectos { nodes { camposProyecto { imagenPrincipal { node {
  sourceUrl
  largeUrl: sourceUrl(size: LARGE)
} } } } } }`;

try {
  const { default: sharp } = await import("sharp");
  const response = await fetch(WP_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
    signal: AbortSignal.timeout(20000),
  });
  const { data } = await response.json();
  await mkdir(OUT_DIR, { recursive: true });

  const results = await Promise.allSettled(
    data.proyectos.nodes.map(async ({ camposProyecto }) => {
      const { sourceUrl, largeUrl } = camposProyecto.imagenPrincipal.node;
      const image = await fetch(largeUrl ?? sourceUrl, {
        signal: AbortSignal.timeout(20000),
      });
      if (!image.ok) throw new Error(`${image.status} ${largeUrl}`);
      const webp = await sharp(Buffer.from(await image.arrayBuffer()))
        .resize({ width: 960, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toBuffer();
      const name = path.parse(new URL(sourceUrl).pathname).name;
      await writeFile(path.join(OUT_DIR, `${name}.webp`), webp);
    }),
  );
  for (const r of results) {
    if (r.status === "rejected") console.warn("Imagen sin convertir:", r.reason);
  }
  console.log(
    `Imágenes convertidas: ${results.filter((r) => r.status === "fulfilled").length} de ${results.length}`,
  );
} catch (error) {
  console.warn("No se convirtieron las imágenes, se usan las originales:", error);
}
