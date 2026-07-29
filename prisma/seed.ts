// Seed script — AFD MILANO
// 12 produits réalistes, catégories, guide des tailles, page d'accueil
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../app/generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding AFD MILANO...\n');

  // ─── Catégories ───
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Polos Homme', slug: 'polos-homme', description: 'Polos d\'inspiration milanaise — coton pima, coupe ajustée', sortOrder: 1 } }),
    prisma.category.create({ data: { name: 'Chemises Homme', slug: 'chemises-homme', description: 'Chemises en coton égyptien et lin italien', sortOrder: 2 } }),
    prisma.category.create({ data: { name: 'Vestes Homme', slug: 'vestes-homme', description: 'Vestes légères et blazers — laine froide, lin, coton', sortOrder: 3 } }),
    prisma.category.create({ data: { name: 'Pantalons Homme', slug: 'pantalons-homme', description: 'Chinos, pantalons en flanelle et lin', sortOrder: 4 } }),
    prisma.category.create({ data: { name: 'Femme', slug: 'femme', description: 'Collection femme — robes, tailleurs, blouses', sortOrder: 5 } }),
    prisma.category.create({ data: { name: 'Accessoires', slug: 'accessoires', description: 'Ceintures, foulards, sacs en cuir italien', sortOrder: 6 } }),
  ]);

  // ─── Guide des tailles ───
  await prisma.sizeGuide.create({
    data: {
      category: 'Homme',
      name: 'Guide des tailles Homme',
      measurements: {
        S: { poitrine: '90-95', taille: '76-81', hanches: '92-97' },
        M: { poitrine: '96-101', taille: '82-87', hanches: '98-103' },
        L: { poitrine: '102-107', taille: '88-93', hanches: '104-109' },
        XL: { poitrine: '108-113', taille: '94-99', hanches: '110-115' },
        XXL: { poitrine: '114-119', taille: '100-105', hanches: '116-121' },
      },
      chart: {},
      isActive: true,
    },
  });

  // ─── Produits ───
  const productsData = [
    // Polos
    { name: 'Polo Milano Premium', slug: 'polo-milano-premium', price: 89, comparePrice: 120, sku: 'AFD-POLO-001', categoryIdx: 0, brand: 'AFD MILANO', material: '100% coton pima', description: 'Polo en coton pima longues fibres. Coupe ajustée, col milanais renforcé, boutons en nacre véritable. Le polo signature AFD MILANO — élégance décontractée.', shortDescription: 'Le polo signature en coton pima. Élégance milanaise au quotidien.' },
    { name: 'Polo Linen Blend', slug: 'polo-linen-blend', price: 99, comparePrice: 135, sku: 'AFD-POLO-002', categoryIdx: 0, brand: 'AFD MILANO', material: '60% coton, 40% lin', description: 'Polo mixte coton-lin, idéal pour l\'été. Texture légèrement texturée, col souple, finitions main. Un basique respirant aux accents italiens.', shortDescription: 'Mélange coton-lin pour un polo d\'été respirant et raffiné.' },
    { name: 'Polo Tricolore Milano', slug: 'polo-tricolore-milano', price: 109, sku: 'AFD-POLO-003', categoryIdx: 0, brand: 'AFD MILANO', material: '100% coton mercerisé', description: 'Polo en coton mercerisé avec bande tricolore discrète sur le col. Clin d\'œil au drapeau italien, finitions couture contrastée. Pièce exclusive.', shortDescription: 'Polo en coton mercerisé, détail tricolore italien sur le col.' },

    // Chemises
    { name: 'Chemise Milano Lin', slug: 'chemise-milano-lin', price: 129, comparePrice: 159, sku: 'AFD-CHEM-001', categoryIdx: 1, brand: 'AFD MILANO', material: '100% lin italien', description: 'Chemise en lin italien pur, coupe regular. Col italien classique, poignets boutonnés, dos pli central. Le lin se patine magnifiquement avec le temps.', shortDescription: 'Chemise en lin italien pur — l\'essence du style milanais.' },
    { name: 'Chemise Oxford Milano', slug: 'chemise-oxford-milano', price: 99, sku: 'AFD-CHEM-002', categoryIdx: 1, brand: 'AFD MILANO', material: '100% coton Oxford', description: 'Chemise Oxford heavyweight, coupe regular. Col button-down, coutures doubles, ourlet arrondi. La chemise de tous les jours, elevée par la qualité des finitions.', shortDescription: 'Oxford heavyweight — la chemise quotidienne parfaite.' },
    { name: 'Chemise Popeline Blanche', slug: 'chemise-popeline-blanche', price: 119, comparePrice: 145, sku: 'AFD-CHEM-003', categoryIdx: 1, brand: 'AFD MILANO', material: '100% coton popeline', description: 'La chemise blanche par excellence. Popeline 120 fils, col semi-italien, poignets mousquetaires. Pièce maîtresse de toute garde-robe élégante.', shortDescription: 'Chemise blanche en popeline 120 fils — l\'indispensable.' },

    // Vestes
    { name: 'Veste Milano Laine', slug: 'veste-milano-laine', price: 249, sku: 'AFD-VEST-001', categoryIdx: 2, brand: 'AFD MILANO', material: '100% laine vierge', description: 'Veste en laine vierge, construction semi-doublée. Coupe italienne légèrement cintrée, épaule naturelle, deux fentes arrière. Le blazer milanais par excellence.', shortDescription: 'Blazer en laine vierge — l\'élégance milanaise par excellence.' },
    { name: 'Veste Lino Traveller', slug: 'veste-lino-traveller', price: 219, comparePrice: 269, sku: 'AFD-VEST-002', categoryIdx: 2, brand: 'AFD MILANO', material: '100% lin froissé', description: 'Veste en lin froissé, non doublée. Idéale pour voyager — se porte froissée avec élégance. Poches patch, structure souple. L\'été en veste.', shortDescription: 'Veste en lin froissé déstructurée — le chic décontracté.' },

    // Pantalons
    { name: 'Chino Milano Cotton', slug: 'chino-milano-cotton', price: 119, sku: 'AFD-PANT-001', categoryIdx: 3, brand: 'AFD MILANO', material: '98% coton, 2% élasthanne', description: 'Chino en coton stretch, coupe slim straight. Taille mi-haute, pinces discrètes, poche ticket. Le pantalon qui fait la transition bureau → soirée.', shortDescription: 'Chino slim straight en coton stretch — polyvalent et élégant.' },
    { name: 'Pantalon Flanelle Milano', slug: 'pantalon-flanelle-milano', price: 159, sku: 'AFD-PANT-002', categoryIdx: 3, brand: 'AFD MILANO', material: '100% laine flanelle', description: 'Pantalon en flanelle de laine, coupe droite. Taille haute, double pli, ourlet 4 cm. Le pantalon d\'hiver qui tombe parfaitement.', shortDescription: 'Flanelle de laine, double pli — le pantalon d\'hiver italien.' },

    // Accessoires
    { name: 'Ceinture Cuir Milano', slug: 'ceinture-cuir-milano', price: 79, sku: 'AFD-ACC-001', categoryIdx: 5, brand: 'AFD MILANO', material: 'Cuir de veau pleine fleur', description: 'Ceinture en cuir de veau pleine fleur, boucle en laiton brossé. 35mm de large, finitions main. Se patine avec le temps.', shortDescription: 'Ceinture en cuir pleine fleur — patine naturelle.' },
    { name: 'Foulard Soie Milano', slug: 'foulard-soie-milano', price: 69, sku: 'AFD-ACC-002', categoryIdx: 5, brand: 'AFD MILANO', material: '100% soie twill', description: 'Foulard en soie twill, impression motifs milanais. 70×70cm, ourlet roulé main. Accessoire signature de la maison.', shortDescription: 'Foulard en soie twill — motif exclusif AFD MILANO.' },
  ];

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
  const products = [];

  for (const p of productsData) {
    const product = await prisma.product.create({
      data: {
        name: p.name,
        slug: p.slug,
        description: p.description,
        shortDescription: p.shortDescription,
        price: p.price,
        comparePrice: p.comparePrice || null,
        sku: p.sku,
        brand: p.brand,
        material: p.material,
        categoryId: categories[p.categoryIdx].id,
        stockQuantity: Math.floor(Math.random() * 40) + 10,
        lowStockAlert: 5,
        isActive: true,
        isFeatured: p.categoryIdx < 4, // vêtements en featured
        images: {
          create: [
            { url: `/products/${p.slug}.jpg`, altText: `${p.name} — AFD MILANO`, isPrimary: true, sortOrder: 0 },
            { url: `/products/${p.slug}-detail.jpg`, altText: `${p.name} — détail`, isPrimary: false, sortOrder: 1 },
          ],
        },
        sizes: {
          create: sizes.map((size, i) => ({
            size,
            stockQty: Math.floor(Math.random() * 15) + 2,
            isActive: true,
          })),
        },
      },
    });
    products.push(product);
    console.log(`  ✅ ${p.name}`);
  }

  console.log(`\n🎉 Seed terminé — ${categories.length} catégories, ${products.length} produits.`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
