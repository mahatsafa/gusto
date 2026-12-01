export const MAKS_BYTE_FOTO = 15 * 1024 * 1024;
export const MAKS_SISI = 8000;
export const MIN_SISI = 320;
export const PRESET = [
  {nama: "Laptop 1920x1080", lebar: 1920, tinggi: 1080},
  {nama: "Laptop 2560x1440", lebar: 2560, tinggi: 1440},
  {nama: "HP 1080x2400", lebar: 1080, tinggi: 2400}
] as const;

export function ukuranSah(lebar: number, tinggi: number): boolean {
  return Number.isInteger(lebar) && Number.isInteger(tinggi) &&
         lebar >= MIN_SISI && lebar <= MAKS_SISI &&
         tinggi >= MIN_SISI && tinggi <= MAKS_SISI;
}

export function fotoSah(tipe: string, byte: number): boolean {
  return (tipe === "image/jpeg" || tipe === "image/png" || tipe === "image/webp") &&
         byte > 0 && byte <= MAKS_BYTE_FOTO;
}

export function sisiQr(lebar: number, tinggi: number, persen: number): number {
  const clampedPersen = Number.isFinite(persen) ? Math.max(10, Math.min(60, persen)) : 22;
  return Math.round(Math.min(lebar, tinggi) * clampedPersen / 100);
}

export function klemQr(x: number, y: number, sisi: number, lebar: number, tinggi: number): {x: number, y: number} {
  const clampedX = Number.isFinite(x) ? Math.max(0, Math.min(x, lebar - sisi)) : 0;
  const clampedY = Number.isFinite(y) ? Math.max(0, Math.min(y, tinggi - sisi)) : 0;
  return {x: Math.round(clampedX), y: Math.round(clampedY)};
}

export function posisiBawaan(sisi: number, lebar: number, tinggi: number): {x: number, y: number} {
  const margin = Math.round(Math.min(lebar, tinggi) * 0.05);
  const x = lebar - sisi - margin;
  const y = tinggi - sisi - margin;
  return klemQr(x, y, sisi, lebar, tinggi);
}

export function potongCover(fw: number, fh: number, lebar: number, tinggi: number): {sx: number, sy: number, sw: number, sh: number} {
  const rasioFoto = fw / fh;
  const rasioTarget = lebar / tinggi;
  let sw, sh;
  if (rasioFoto > rasioTarget) {
    sh = fh;
    sw = sh * rasioTarget;
  } else {
    sw = fw;
    sh = sw / rasioTarget;
  }
  const sx = (fw - sw) / 2;
  const sy = (fh - sh) / 2;
  return {sx, sy, sw, sh};
}