import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://lexia.app', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: 'https://lexia.app/#recursos', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://lexia.app/#modulos', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://lexia.app/#planos', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: 'https://lexia.app/#como-funciona', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: 'https://lexia.app/#sobre', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
  ];
}
