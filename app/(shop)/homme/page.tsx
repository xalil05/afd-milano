// Page Homme — toutes les catégories homme
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product/ProductCard';
import Link from 'next/link';
import type { Product } from '@/types';

export const metadata: Metadata = {
  title: 'Collection Homme — AFD MILANO',
  description: 'Polos, chemises, vestes et pantalons — l\'élégance milanaise au masculin.',
};

export default async function HommePage() {
  const [categories, products] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true, name: { notIn: ['Femme', 'Accessoires'] } },
      orderBy: { sortOrder: 'asc' },
    }),
    prisma.product.findMany({
      where: {
        isActive: true,
        category: { name: { notIn: ['Femme', 'Accessoires'] } },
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
        <span className="text-stone-800 font-medium">Homme</span>
      </nav>

      <h1 className="text-4xl font-light text-stone-800 mb-2">Collection Homme</h1>
      <p className="text-stone-500 mb-10">L&apos;élégance milanaise au masculin</p>

      {/* Catégories */}
      <div className="flex gap-3 mb-10 flex-wrap">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/${cat.slug}`}
            className="px-4 py-2 rounded-full border border-stone-200 text-sm text-stone-600 hover:border-amber-400 hover:text-amber-600 transition-colors"
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8">
        {mapped.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
