import { NAMA, DESKRIPSI, PORTFOLIO_URL } from '@/lib/seo';

export default function Home() {
  return (
    <>
      <h1 className="font-display text-3xl font-bold mb-4">{NAMA}</h1>
      <p className="text-lg text-muted mb-6">{DESKRIPSI}</p>
      <a
        href={PORTFOLIO_URL}
        className="inline-block px-4 py-2 bg-surface border border-line rounded text-fg hover:bg-surface-2 transition font-medium"
      >Lihat portfolio lengkap</a>
    </>
  );
}
