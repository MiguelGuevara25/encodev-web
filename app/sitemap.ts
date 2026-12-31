import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://encodev.site/" },
    { url: "https://encodev.site/carta-digital/" },
    { url: "https://encodev.site/clases/" },
  ];
}
