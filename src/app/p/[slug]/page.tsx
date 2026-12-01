import { notFound } from "next/navigation";
import { ambilProyek } from "@/lib/ambil-proyek";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proyek = await ambilProyek();
  const item = proyek?.find((p) => p.slug === slug);

  if (!item) {
    return {};
  }

  return {
    title: item.title,
    description: item.summary.id,
    alternates: {
      canonical: `/p/${slug}`,
    },
  };
}

export default async function ProyekDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const proyek = await ambilProyek();
  const item = proyek?.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-8">{item.title}</h1>
      <p className="text-muted mb-4">{item.summary.id}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {item.tags.map((tag) => (
          <span key={tag} className="bg-surface px-2 py-1 rounded text-sm text-fg">{tag}</span>
        ))}
      </div>
      <a href={item.gusto.url} className="text-fg underline mb-4 inline-block" rel="noopener noreferrer">
        {item.gusto.catatan.id}
      </a>
      <div>
        <Link href="/" className="text-fg underline">Kembali ke Beranda</Link>
      </div>
    </>
  );
}
