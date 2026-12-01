import type { Metadata } from "next";
import ambilRilis from "@/lib/ambil-rilis";

const deskripsi = "Sistem operasi x86-64 yang ditulis dari nol (UEFI via Limine).";

const statusJujur = "Selesai sampai tahap mesin virtual; belum diuji di perangkat keras asli.";

export const metadata: Metadata = {
  title: "bmahOS",
  description: deskripsi,
  alternates: {
    canonical: "/bmahos",
  },
};

export const revalidate = 3600;

export default async function BmahOS() {
  const rilis = await ambilRilis();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">bmahOS</h1>
      <p className="text-muted mb-8">{deskripsi}</p>
      <p className="text-fg mb-8">{statusJujur}</p>
      {rilis ? (
        <div className="bg-surface-2 p-4 rounded-lg border border-line mb-8">
          <h2 className="text-xl font-semibold mb-2">Unduh</h2>
          <p className="text-fg mb-2">Nama: {rilis.nama}</p>
          <p className="text-fg mb-2">Tag: {rilis.tag}</p>
          <p className="text-fg mb-2">Ukuran: {(rilis.ukuran / (1024 * 1024)).toFixed(2)} MiB</p>
          <p className="text-fg mb-2">SHA256:</p>
          <code className="block bg-surface p-2 rounded text-fg break-all">{rilis.sha256}</code>
          <p className="text-fg mt-2">Periksa checksum:</p>
          <code className="block bg-surface p-2 rounded text-fg break-all">sha256sum {rilis.nama}</code>
          <a
            href={rilis.url}
            className="text-fg underline mt-4 inline-block"
            rel="noopener noreferrer"
          >
            Unduh ISO
          </a>
        </div>
      ) : (
        <p className="text-fg mb-8">Berkas ISO belum tersedia.</p>
      )}
      <a
        href="https://github.com/mahatsafa/bmahOS"
        className="text-fg underline"
        rel="noopener noreferrer"
      >
        Kunjungi repositori bmahOS
      </a>
    </div>
  );
}
