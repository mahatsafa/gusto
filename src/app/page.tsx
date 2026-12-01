import { ambilProyek } from "@/lib/ambil-proyek";
import { NAMA, DESKRIPSI, PORTFOLIO_URL } from "@/lib/seo";
import Link from "next/link";

export const revalidate = 3600;

export default async function Home() {
  const proyek = await ambilProyek();

  return (
    <>
      <h1 className="text-3xl font-bold mb-4">{NAMA}</h1>
      <p className="text-muted mb-8">{DESKRIPSI}</p>
      <a href={PORTFOLIO_URL} className="text-fg underline mb-8 inline-block">Portfolio</a>

      <h2 className="text-2xl font-bold mb-6">Alat dan unduhan</h2>
      <Link href="/bmahos" className="text-fg underline mb-6 block">bmahOS</Link>
      <Link href="/wallpaper" className="text-fg underline mb-6 block">Pembuat Wallpaper QR</Link>

      <h2 className="text-2xl font-bold mb-6">Proyek</h2>
      {proyek === null ? (
        <p className="text-fg">Daftar proyek sedang tidak tersedia.</p>
      ) : proyek.length === 0 ? (
        <p className="text-fg">Belum ada proyek di sini.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {proyek.map((p) => (
            <div key={p.slug} className="bg-surface-2 p-4 rounded-lg border border-line">
              <h3 className="text-xl font-semibold mb-2">
                <Link href={`/p/${p.slug}`} className="text-fg underline">{p.title}</Link>
              </h3>
              <p className="text-muted mb-2">{p.summary.id}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {p.tags.map((tag) => (
                  <span key={tag} className="bg-surface px-2 py-1 rounded text-sm text-fg">{tag}</span>
                ))}
              </div>
              <a href={p.gusto.url} className="text-fg underline" rel="noopener noreferrer">
                {p.gusto.catatan.id}
              </a>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
