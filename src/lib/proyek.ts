export type Proyek = {
  slug: string;
  title: string;
  summary: { id: string; en: string };
  tags: string[];
  gusto: { jenis: "tautan" | "unduhan" | "alat"; url: string; catatan: { id: string; en: string } };
  repo: string;
  demo: string;
  image: string;
};

export const MAKS_BYTE = 65536;
export const MAKS_PROYEK = 50;

export function uraiProyek(teks: string): Proyek[] | null {
  const encoder = new TextEncoder();
  if (encoder.encode(teks).length > MAKS_BYTE) return null;

  let data;
  try {
    data = JSON.parse(teks);
  } catch {
    return null;
  }

  if (typeof data !== "object" || data === null || data.versi !== 1 || !Array.isArray(data.proyek)) {
    return null;
  }

  const mentah = data.proyek as any[];
  if (mentah.length > MAKS_PROYEK) return null;

  const hasil: Proyek[] = [];
  const slugTerpakai = new Set<string>();

  for (const item of mentah) {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof item.slug !== "string" ||
      !/^[a-z0-9-]{1,60}$/.test(item.slug) ||
      slugTerpakai.has(item.slug) ||
      typeof item.title !== "string" ||
      item.title.length < 1 ||
      item.title.length > 120 ||
      typeof item.summary !== "object" ||
      typeof item.summary?.id !== "string" ||
      item.summary.id.length > 2000 ||
      typeof item.summary?.en !== "string" ||
      item.summary.en.length > 2000 ||
      !Array.isArray(item.tags) ||
      item.tags.length > 12 ||
      item.tags.some((t: any) => typeof t !== "string") ||
      typeof item.gusto !== "object" ||
      !["tautan", "unduhan", "alat"].includes(item.gusto?.jenis) ||
      typeof item.gusto.url !== "string" ||
      !item.gusto.url.startsWith("https://") ||
      item.gusto.url.length > 300 ||
      item.gusto.url.includes(" ") ||
      typeof item.gusto.catatan !== "object" ||
      typeof item.gusto.catatan.id !== "string" ||
      item.gusto.catatan.id.length < 1 ||
      item.gusto.catatan.id.length > 300 ||
      typeof item.gusto.catatan.en !== "string" ||
      item.gusto.catatan.en.length < 1 ||
      item.gusto.catatan.en.length > 300
    ) {
      continue;
    }

    slugTerpakai.add(item.slug);
    hasil.push({
      slug: item.slug,
      title: item.title,
      summary: { id: item.summary.id, en: item.summary.en },
      tags: item.tags,
      gusto: {
        jenis: item.gusto.jenis,
        url: item.gusto.url,
        catatan: { id: item.gusto.catatan.id, en: item.gusto.catatan.en },
      },
      repo: typeof item.repo === "string" && item.repo.startsWith("https://") ? item.repo : "",
      demo: typeof item.demo === "string" && item.demo.startsWith("https://") ? item.demo : "",
      image: typeof item.image === "string" && item.image.startsWith("https://") ? item.image : "",
    });
  }

  return hasil;
}
