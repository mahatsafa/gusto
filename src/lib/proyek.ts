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

  const mentah = data.proyek as unknown[];
  if (mentah.length > MAKS_PROYEK) return null;

  const hasil: Proyek[] = [];
  const slugTerpakai = new Set<string>();

  const objek = (v: unknown): Record<string, unknown> => typeof v === "object" && v !== null ? v as Record<string, unknown> : {};
  const cekTeks = (v: unknown, min: number, maks: number): v is string => typeof v === "string" && v.length >= min && v.length <= maks;

  for (const mentahItem of mentah) {
    const item = objek(mentahItem);
    const summary = objek(item.summary);
    const gusto = objek(item.gusto);
    const catatan = objek(gusto.catatan);

    if (
      !cekTeks(item.slug, 1, 60) ||
      !/^[a-z0-9-]{1,60}$/.test(item.slug) ||
      slugTerpakai.has(item.slug) ||
      !cekTeks(item.title, 1, 120) ||
      !cekTeks(summary.id, 0, 2000) ||
      !cekTeks(summary.en, 0, 2000) ||
      !Array.isArray(item.tags) ||
      item.tags.length > 12 ||
      item.tags.some((t: unknown) => typeof t !== "string") ||
      !["tautan", "unduhan", "alat"].includes(gusto.jenis as string) ||
      !cekTeks(gusto.url, 8, 300) ||
      !gusto.url.startsWith("https://") ||
      gusto.url.includes(" ") ||
      !cekTeks(catatan.id, 1, 300) ||
      !cekTeks(catatan.en, 1, 300)
    ) {
      continue;
    }

    slugTerpakai.add(item.slug);

    hasil.push({
      slug: item.slug,
      title: item.title,
      summary: { id: summary.id, en: summary.en },
      tags: item.tags as string[],
      gusto: {
        jenis: gusto.jenis as "tautan" | "unduhan" | "alat",
        url: gusto.url,
        catatan: { id: catatan.id, en: catatan.en },
      },
      repo: typeof item.repo === "string" && item.repo.startsWith("https://") ? item.repo : "",
      demo: typeof item.demo === "string" && item.demo.startsWith("https://") ? item.demo : "",
      image: typeof item.image === "string" && item.image.startsWith("https://") ? item.image : "",
    });
  }

  return hasil;
}
