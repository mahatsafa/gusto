import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

const urls = [
  {
    url: SITE_URL + '/',
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return urls;
}

