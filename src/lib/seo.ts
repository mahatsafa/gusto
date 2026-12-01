// src/lib/seo.ts
export const SITE_URL = "https://mahatsafa.vercel.app";
export const SITE_NAME = "Bima Gusto Mahatsafa · Proyek";
export const PORTFOLIO_URL = "https://gustomahatsafa.vercel.app";
export const NAMA = "Bima Gusto Mahatsafa";
export const DESKRIPSI = "Proyek-proyek Bima Gusto Mahatsafa";

export function jsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": SITE_URL + '/#website',
        "url": SITE_URL,
        "name": SITE_NAME,
        "description": DESKRIPSI,
        "publisher": { "@id": PORTFOLIO_URL + '/#person' }
      },
      {
        "@type": "Person",
        "@id": PORTFOLIO_URL + '/#person',
        "name": NAMA,
        "alternateName": "mahatsafa",
        "url": PORTFOLIO_URL,
        "sameAs": [PORTFOLIO_URL, "https://github.com/mahatsafa"]
      },
    ],
  };
  // Escape < menjadi \u003c
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
