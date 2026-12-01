export type Rilis = {
  tag: string;
  nama: string;
  ukuran: number;
  sha256: string;
  url: string;
};

export const MAKS_BYTE = 524288;

export function uraiRilis(teks: string): Rilis | null {
  const encoder = new TextEncoder();
  if (encoder.encode(teks).length > MAKS_BYTE) return null;

  let data;
  try {
    data = JSON.parse(teks);
  } catch {
    return null;
  }

  if (!Array.isArray(data)) return null;

  for (const release of data) {
    if (
      typeof release !== "object" ||
      release === null ||
      release.draft === true ||
      !Array.isArray(release.assets) ||
      typeof release.tag_name !== "string" ||
      release.tag_name.length < 1 ||
      release.tag_name.length > 60
    ) {
      continue;
    }

    for (const asset of release.assets) {
      if (
        typeof asset !== "object" ||
        asset === null ||
        typeof asset.name !== "string" ||
        !asset.name.endsWith(".iso") ||
        asset.name.length > 120 ||
        typeof asset.browser_download_url !== "string" ||
        !asset.browser_download_url.startsWith("https://github.com/mahatsafa/bmahOS/releases/download/") ||
        asset.browser_download_url.length > 300 ||
        typeof asset.size !== "number" ||
        asset.size <= 0 ||
        typeof asset.digest !== "string" ||
        !/^sha256:[0-9a-f]{64}$/.test(asset.digest)
      ) {
        continue;
      }

      return {
        tag: release.tag_name,
        nama: asset.name,
        ukuran: asset.size,
        sha256: asset.digest.slice(7),
        url: asset.browser_download_url,
      };
    }
  }

  return null;
}