// API Panier — Redis-backed cart
// POST /api/cart — ajouter un article
// GET /api/cart — récupérer le panier
// PATCH /api/cart — modifier quantité
// DELETE /api/cart — supprimer un article
import { NextRequest, NextResponse } from 'next/server';
import { redis } from '@/lib/redis';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

async function getCartId(): Promise<string> {
  const cookieStore = await cookies();
  const cartId = cookieStore.get('cartId')?.value || `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  return cartId;
}

async function getCart(cartId: string) {
  const raw = await redis.get(`cart:${cartId}`);
  if (!raw) return { items: [], itemCount: 0, subtotal: 0 };
  return JSON.parse(raw);
}

async function saveCart(cartId: string, cart: Record<string, unknown>) {
  await redis.set(`cart:${cartId}`, JSON.stringify(cart), 'EX', 60 * 60 * 24 * 7); // 7 jours
}

// GET — récupérer le panier
export async function GET() {
  const cartId = await getCartId();
  const cart = await getCart(cartId);

  const response = NextResponse.json({ cart });
  response.cookies.set('cartId', cartId, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return response;
}

// POST — ajouter un article
export async function POST(request: NextRequest) {
  const cartId = await getCartId();
  const { productId, size, quantity = 1 } = await request.json();

  // Vérifier le produit
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: {
      id: true,
      name: true,
      price: true,
      slug: true,
      images: { where: { isPrimary: true }, take: 1, select: { url: true, altText: true } },
    },
  });

  if (!product) {
    return NextResponse.json({ error: 'Produit introuvable' }, { status: 404 });
  }

  const cart = await getCart(cartId);
  const price = Number(product.price);

  // Chercher si l'article existe déjà (même produit + même taille)
  const existingIdx = cart.items.findIndex(
    (item: { productId: string; size: string }) => item.productId === productId && item.size === size
  );

  if (existingIdx >= 0) {
    cart.items[existingIdx].quantity += quantity;
    cart.items[existingIdx].totalPrice = cart.items[existingIdx].quantity * price;
  } else {
    cart.items.push({
      id: `${productId}_${size}`,
      productId,
      size,
      quantity,
      unitPrice: price,
      totalPrice: price * quantity,
      product: {
        id: product.id,
        name: product.name,
        slug: product.slug,
        image: product.images[0]?.url || '',
      },
    });
  }

  // Recalculer
  cart.itemCount = cart.items.reduce((sum: number, i: { quantity: number }) => sum + i.quantity, 0);
  cart.subtotal = cart.items.reduce((sum: number, i: { totalPrice: number }) => sum + i.totalPrice, 0);

  await saveCart(cartId, cart);

  const response = NextResponse.json({ cart });
  response.cookies.set('cartId', cartId, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return response;
}

// PATCH — modifier quantité
export async function PATCH(request: NextRequest) {
  const cartId = await getCartId();
  const { itemId, quantity } = await request.json();
  const cart = await getCart(cartId);

  const item = cart.items.find((i: { id: string }) => i.id === itemId);
  if (!item) {
    return NextResponse.json({ error: 'Article introuvable' }, { status: 404 });
  }

  if (quantity <= 0) {
    cart.items = cart.items.filter((i: { id: string }) => i.id !== itemId);
  } else {
    item.quantity = quantity;
    item.totalPrice = item.unitPrice * quantity;
  }

  cart.itemCount = cart.items.reduce((sum: number, i: { quantity: number }) => sum + i.quantity, 0);
  cart.subtotal = cart.items.reduce((sum: number, i: { totalPrice: number }) => sum + i.totalPrice, 0);

  await saveCart(cartId, cart);

  const response = NextResponse.json({ cart });
  response.cookies.set('cartId', cartId, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return response;
}

// DELETE — supprimer un article
export async function DELETE(request: NextRequest) {
  const cartId = await getCartId();
  const { itemId } = await request.json();
  const cart = await getCart(cartId);

  cart.items = cart.items.filter((i: { id: string }) => i.id !== itemId);
  cart.itemCount = cart.items.reduce((sum: number, i: { quantity: number }) => sum + i.quantity, 0);
  cart.subtotal = cart.items.reduce((sum: number, i: { totalPrice: number }) => sum + i.totalPrice, 0);

  await saveCart(cartId, cart);

  const response = NextResponse.json({ cart });
  response.cookies.set('cartId', cartId, {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
  return response;
}
