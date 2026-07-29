import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://afd-milano.com';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/checkout', '/panier', '/compte/', '/admin/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
