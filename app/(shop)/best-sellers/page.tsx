// Page Best Sellers — produits les plus populaires
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types';

export const metadata: Metadata = {
  title: 'Best Sellers — AFD MILANO',
  description: 'Les pièces les plus populaires de la collection AFD MILANO.',
};

export default async function BestSellersPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    include: {
      images: { where: { isPrimary: true }, take: 1 },
      category: { select: { id: true, name: true, slug: true } },
    },
    take: 12,
  });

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
        <span className="text-stone-800 font-medium">Best Sellers</span>
      </nav>

      <h1 className="text-4xl font-light text-stone-800 mb-2">Best Sellers</h1>
      <p className="text-stone-500 mb-10">Nos pièces les plus appréciées</p>

      {mapped.length === 0 ? (
        <p className="text-stone-400 py-20 text-center">Aucun produit pour le moment.</p>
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
