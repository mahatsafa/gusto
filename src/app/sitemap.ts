import { ambilProyek } from "@/lib/ambil-proyek";
import { SITE_URL } from "@/lib/seo";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const proyek = await ambilProyek() || [];
  
  const routes = proyek.map((p) => ({
    url: `${SITE_URL}/p/${p.slug}`,
  }));

  return [
    {
      url: SITE_URL + "/",
    },
    {
      url: SITE_URL + "/bmahos",
    },
    {
      url: SITE_URL + "/wallpaper",
    },
    ...routes,
  ];
}
