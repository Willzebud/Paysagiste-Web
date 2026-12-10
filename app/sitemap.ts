import type { MetadataRoute } from "next";

const SITE_URL = "https://www.eclairciepaysages.fr";

// sitemap.xml natif Next.js (remplace next-sitemap et son postbuild).
// Pages publiques indexables ; l'URL de l'accueil reprend le lien canonique du layout.
// Pas d'entrée images : Next les place avant <lastmod>, ce qui invalide le schéma sitemap 0.9.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/mentions-legales`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.7,
    },
  ];
}
