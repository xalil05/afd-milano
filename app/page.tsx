import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import type { Product, Category } from '@/types';

// Récupération des catégories pour la navigation
async function getCategories(): Promise<Category[]> {
  const cats = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
    select: { id: true, name: true, slug: true, description: true },
  });
  return cats as unknown as Category[];
}

// Récupération des produits mis en avant
async function getFeaturedProducts(): Promise<Product[]> {
  const products = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    include: {
      images: { where: { isPrimary: true }, take: 1 },
      category: { select: { id: true, name: true, slug: true } },
      sizes: { where: { isActive: true }, select: { size: true } },
    },
    orderBy: { createdAt: 'desc' },
    take: 6,
  });

  return products.map((p) => ({
    ...p,
    price: Number(p.price),
    comparePrice: p.comparePrice ? Number(p.comparePrice) : null,
    images: p.images.map((img) => ({ url: img.url, alt: img.altText || p.name, isPrimary: img.isPrimary })),
    sizes: p.sizes.map((s) => s.size),
  })) as unknown as Product[];
}

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getCategories(),
    getFeaturedProducts(),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[80vh] bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 flex items-center">
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <p className="text-amber-400/80 font-light tracking-[0.3em] uppercase mb-4 text-sm">
            Milano · Italia
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 leading-[1.05]">
            L&apos;élégance
            <br />
            <span className="text-amber-300 italic">milanaise</span>
          </h1>
          <p className="text-stone-300 text-lg md:text-xl max-w-lg mb-10 font-light leading-relaxed">
            Des pièces intemporelles, des matières d&apos;exception, une allure qui ne se démode pas.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-full px-8 h-12">
              <Link href="/homme">
                Collection Homme <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-stone-500 text-white hover:bg-stone-800 rounded-full px-8 h-12">
              <Link href="/femme">
                Collection Femme
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-light text-stone-800 mb-2">Nos catégories</h2>
          <p className="text-stone-500 mb-10">L&apos;essentiel du dressing milanais</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/${cat.slug}`}
                className="group bg-white p-6 rounded-lg border border-stone-200 hover:border-amber-300 hover:shadow-md transition-all text-center"
              >
                <h3 className="font-medium text-stone-800 group-hover:text-amber-600 transition-colors">
                  {cat.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Produits featured */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-light text-stone-800 mb-2">Nouveautés</h2>
              <p className="text-stone-500">Les dernières pièces de la collection</p>
            </div>
            <Button asChild variant="ghost" className="text-stone-600 hover:text-amber-600">
              <Link href="/nouveautes">
                Voir tout <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/produit/${product.slug}`}
                className="group"
              >
                <div className="aspect-[3/4] bg-stone-100 rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                  {product.images[0]?.url ? (
                    <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400 text-sm">
                      {product.name}
                    </div>
                  ) : (
                    <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400 text-sm">
                      {product.name}
                    </div>
                  )}
                </div>
                <p className="text-xs text-stone-400 uppercase tracking-wide mb-1">
                  {product.category.name}
                </p>
                <h3 className="font-medium text-stone-800 group-hover:text-amber-600 transition-colors mb-1">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-900">
                    {product.price.toLocaleString('fr-FR')} €
                  </span>
                  {product.comparePrice && (
                    <span className="text-stone-400 line-through text-sm">
                      {product.comparePrice.toLocaleString('fr-FR')} €
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Réassurance */}
      <section className="py-16 bg-stone-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="font-medium text-amber-400 mb-2">Livraison offerte</h3>
              <p className="text-stone-400 text-sm">Dès 150 € d&apos;achat en France et Europe</p>
            </div>
            <div>
              <h3 className="font-medium text-amber-400 mb-2">Retours 30 jours</h3>
              <p className="text-stone-400 text-sm">Essayez chez vous, retournez si besoin</p>
            </div>
            <div>
              <h3 className="font-medium text-amber-400 mb-2">Paiement sécurisé</h3>
              <p className="text-stone-400 text-sm">Stripe · 3D Secure · Apple Pay</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Journal */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-6 text-center max-w-2xl">
          <h2 className="text-3xl font-light text-stone-800 mb-4">Le Journal AFD</h2>
          <p className="text-stone-500 mb-8 leading-relaxed">
            Histoires de style, coulisses de fabrication, interviews d&apos;artisans.
            Recevez notre journal et 10 % sur votre première commande.
          </p>
          <form className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="votre@email.com"
              className="flex-1 px-4 py-3 rounded-full border border-stone-300 bg-white text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-amber-400"
            />
            <Button type="submit" className="bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-full px-6">
              S&apos;inscrire
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
