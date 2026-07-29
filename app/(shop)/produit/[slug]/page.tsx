// Fiche produit — /produit/[slug]
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import AddToCartForm from './AddToCartForm';
import type { Product } from '@/types';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    select: { name: true, shortDescription: true },
  });
  if (!product) return { title: 'Produit introuvable' };
  return {
    title: `${product.name} — AFD MILANO`,
    description: product.shortDescription || '',
  };
}

async function getProduct(slug: string): Promise<Product | null> {
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      images: { orderBy: { sortOrder: 'asc' } },
      category: { select: { id: true, name: true, slug: true } },
      sizes: { where: { isActive: true, stockQty: { gt: 0 } }, orderBy: { size: 'asc' } },
      reviews: {
        where: { isVerified: true },
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { user: { select: { firstName: true } } },
      },
    },
  });

  if (!product) return null;

  // Produits similaires (même catégorie, exclu celui-ci)
  const related = await prisma.product.findMany({
    where: { categoryId: product.categoryId, id: { not: product.id }, isActive: true },
    include: {
      images: { where: { isPrimary: true }, take: 1 },
      category: { select: { id: true, name: true, slug: true } },
    },
    take: 4,
  });

  const mapped: Product = {
    ...product,
    price: Number(product.price),
    comparePrice: product.comparePrice ? Number(product.comparePrice) : undefined,
    images: product.images.map((img) => ({ url: img.url, alt: img.altText || product.name, isPrimary: img.isPrimary })),
    sizes: product.sizes.map((s) => s.size),
    reviews: product.reviews.map((r) => ({
      rating: r.rating,
      count: 1,
      average: r.rating,
    })),
    relatedProducts: related.map((rp) => ({
      ...rp,
      price: Number(rp.price),
      comparePrice: rp.comparePrice ? Number(rp.comparePrice) : undefined,
      images: rp.images.map((img) => ({ url: img.url, alt: img.altText || rp.name, isPrimary: img.isPrimary })),
    })) as unknown as Product[],
  } as unknown as Product;

  return mapped;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const reviews = product.reviews as unknown as { rating: number }[] | undefined;
  const avgRating = reviews && reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-stone-400 mb-8">
        <a href="/" className="hover:text-amber-600">Accueil</a>
        <span className="mx-2">/</span>
        <a href={`/${product.category.slug}`} className="hover:text-amber-600">{product.category.name}</a>
        <span className="mx-2">/</span>
        <span className="text-stone-800 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Galerie */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-stone-100 rounded-lg overflow-hidden flex items-center justify-center">
            {product.images[0]?.url ? (
              <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400">
                {product.name}
              </div>
            ) : (
              <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400 text-lg">
                {product.name}
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, i) => (
                <div key={i} className="aspect-square bg-stone-100 rounded overflow-hidden flex items-center justify-center text-xs text-stone-400">
                  {i + 1}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Infos produit */}
        <div>
          <p className="text-xs text-stone-400 uppercase tracking-wide mb-2">{product.category.name}</p>
          <h1 className="text-3xl font-light text-stone-800 mb-4">{product.name}</h1>

          {/* Prix */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-2xl font-semibold text-stone-900">
              {product.price.toLocaleString('fr-FR')} €
            </span>
            {product.comparePrice && (
              <span className="text-lg text-stone-400 line-through">
                {product.comparePrice.toLocaleString('fr-FR')} €
              </span>
            )}
          </div>

          {/* Note */}
          {avgRating && (
            <div className="flex items-center gap-1 mb-6 text-sm text-stone-500">
              {'★'.repeat(Math.round(Number(avgRating)))}{'☆'.repeat(5 - Math.round(Number(avgRating)))}
              <span className="ml-1">{avgRating} / 5</span>
            </div>
          )}

          {/* Description */}
          <p className="text-stone-600 leading-relaxed mb-8">{product.shortDescription || product.description}</p>

          {/* Matière & marque */}
          <div className="space-y-2 mb-8 text-sm">
            {product.brand && (
              <p><span className="text-stone-400">Marque :</span> <span className="text-stone-700">{product.brand}</span></p>
            )}
            {product.material && (
              <p><span className="text-stone-400">Matière :</span> <span className="text-stone-700">{product.material}</span></p>
            )}
            {product.sku && (
              <p><span className="text-stone-400">Réf :</span> <span className="text-stone-700">{product.sku}</span></p>
            )}
          </div>

          {/* Formulaire ajout panier */}
          <AddToCartForm product={product} />
        </div>
      </div>

      {/* Produits similaires */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t">
          <h2 className="text-2xl font-light text-stone-800 mb-8">Vous aimerez aussi</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
            {product.relatedProducts.slice(0, 4).map((rp) => (
              <a key={rp.id} href={`/produit/${rp.slug}`} className="group">
                <div className="aspect-[3/4] bg-stone-100 rounded-lg mb-3 overflow-hidden flex items-center justify-center">
                  <span className="text-stone-400 text-sm">{rp.name}</span>
                </div>
                <h3 className="text-sm font-medium text-stone-800 group-hover:text-amber-600 truncate">{rp.name}</h3>
                <p className="text-sm font-semibold mt-1">{rp.price.toLocaleString('fr-FR')} €</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
