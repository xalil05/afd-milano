// Page catégorie — [slug] dynamique
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types';

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tri?: string; page?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) return { title: 'Catégorie introuvable' };
  return {
    title: `${category.name} — AFD MILANO`,
    description: category.description || `Découvrez notre collection ${category.name.toLowerCase()} AFD MILANO.`,
  };
}

async function getCategoryData(slug: string, sort: string, page: number) {
  const category = await prisma.category.findUnique({
    where: { slug, isActive: true },
    include: {
      parent: { select: { name: true, slug: true } },
      children: { where: { isActive: true }, select: { id: true, name: true, slug: true } },
    },
  });
  if (!category) return null;

  const orderBy: Record<string, string> =
    sort === 'prix-asc' ? { price: 'asc' } :
    sort === 'prix-desc' ? { price: 'desc' } :
    sort === 'nouveautes' ? { createdAt: 'desc' } :
    { createdAt: 'desc' };

  const limit = 12;
  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where: {
        categoryId: category.id,
        isActive: true,
      },
      include: {
        images: { where: { isPrimary: true }, take: 1 },
        category: { select: { id: true, name: true, slug: true } },
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where: { categoryId: category.id, isActive: true } }),
  ]);

  const mapped: Product[] = products.map((p) => ({
    ...p,
    price: Number(p.price),
    comparePrice: p.comparePrice ? Number(p.comparePrice) : undefined,
    images: p.images.map((img) => ({ url: img.url, alt: img.altText || p.name, isPrimary: img.isPrimary })),
    sizes: [],
  })) as unknown as Product[];

  return { category, products: mapped, pagination: { page, limit, total, pages: Math.ceil(total / limit) } };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { tri = 'default', page: pageStr = '1' } = await searchParams;
  const page = parseInt(pageStr);

  const data = await getCategoryData(slug, tri, page);
  if (!data) notFound();

  const { category, products, pagination } = data;

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-stone-400 mb-8">
        <a href="/" className="hover:text-amber-600">Accueil</a>
        <span className="mx-2">/</span>
        <span className="text-stone-800 font-medium">{category.name}</span>
      </nav>

      {/* En-tête */}
      <div className="mb-10">
        <h1 className="text-4xl font-light text-stone-800 mb-2">{category.name}</h1>
        {category.description && (
          <p className="text-stone-500 max-w-2xl">{category.description}</p>
        )}
        <p className="text-sm text-stone-400 mt-2">{pagination.total} produit{pagination.total > 1 ? 's' : ''}</p>
      </div>

      <div className="flex gap-8">
        {/* Filtres — sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          {/* Sous-catégories */}
          {category.children.length > 0 && (
            <div className="mb-8">
              <h3 className="font-medium text-stone-800 mb-3 text-sm uppercase tracking-wide">Sous-catégories</h3>
              <ul className="space-y-1">
                {category.children.map((child) => (
                  <li key={child.id}>
                    <a href={`/${child.slug}`} className="text-stone-500 hover:text-amber-600 text-sm transition-colors">
                      {child.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tri */}
          <div>
            <h3 className="font-medium text-stone-800 mb-3 text-sm uppercase tracking-wide">Trier par</h3>
            <ul className="space-y-1">
              {[
                { value: 'default', label: 'Par défaut' },
                { value: 'nouveautes', label: 'Nouveautés' },
                { value: 'prix-asc', label: 'Prix croissant' },
                { value: 'prix-desc', label: 'Prix décroissant' },
              ].map((opt) => (
                <li key={opt.value}>
                  <a
                    href={`/${slug}?tri=${opt.value}`}
                    className={`text-sm transition-colors ${tri === opt.value ? 'text-amber-600 font-medium' : 'text-stone-500 hover:text-amber-600'}`}
                  >
                    {opt.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Grille produits */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-center py-20 text-stone-400">
              <p className="text-lg">Aucun produit dans cette catégorie pour le moment.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center gap-2 mt-12">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={`/${slug}?tri=${tri}&page=${p}`}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-colors ${
                        p === page ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
