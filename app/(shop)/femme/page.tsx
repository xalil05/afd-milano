// Page Femme — Collection femme AFD MILANO
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product/ProductCard';
import Link from 'next/link';
import type { Product } from '@/types';

export const metadata: Metadata = {
  title: 'Collection Femme — AFD MILANO',
  description: 'Robes, tailleurs et blouses — l\'élégance milanaise au féminin.',
};

export default async function FemmePage() {
  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true, name: 'Femme' },
      orderBy: { sortOrder: 'asc' },
    }),
    prisma.product.findMany({
      where: {
        isActive: true,
        category: { name: 'Femme' },
      },
      include: {
        images: { where: { isPrimary: true }, take: 1 },
        category: { select: { id: true, name: true, slug: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 16,
    }),
  ]);

  const mapped: Product[] = products.map((p) => ({
    ...p,
    price: Number(p.price),
    comparePrice: p.comparePrice ? Number(p.comparePrice) : undefined,
    images: p.images.map((img) => ({ url: img.url, alt: img.altText || p.name, isPrimary: img.isPrimary })),
    sizes: [],
  })) as unknown as Product[];

  return (
    <div className="container mx-auto px-6 py-12">
      <nav className="text-sm text-stone-400 mb-8">
        <a href="/" className="hover:text-amber-600">Accueil</a>
        <span className="mx-2">/</span>
        <span className="text-stone-800 font-medium">Femme</span>
      </nav>

      <h1 className="text-4xl font-light text-stone-800 mb-2">Collection Femme</h1>
      <p className="text-stone-500 mb-10">L&apos;élégance milanaise au féminin</p>

      {categories.length > 0 && (
        <div className="flex gap-3 mb-10 flex-wrap">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.slug}`}
              className="px-4 py-2 rounded-full border border-stone-200 text-sm text-stone-600 hover:border-rose-400 hover:text-rose-600 transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}

      {mapped.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-stone-400 text-lg mb-2">Collection à venir</p>
          <p className="text-stone-300 text-sm">La collection femme AFD MILANO sera disponible prochainement.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
          {mapped.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
