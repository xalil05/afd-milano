// API Orders — création de commande (mock, sans Stripe)
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { redis } from '@/lib/redis';
import { cookies } from 'next/headers';

function generateOrderNumber(): string {
  const seq = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `AFD-${Date.now().toString(36).toUpperCase()}-${seq}`;
}

export async function POST(request: NextRequest) {
  try {
    const { shippingAddress, items } = await request.json();

    // Calcul du total
    let subtotal = 0;
    const orderItems = [];
    
    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
        select: { id: true, price: true, name: true, slug: true },
      });
      
      if (!product) {
        return NextResponse.json({ error: `Produit ${item.productId} introuvable` }, { status: 400 });
      }

      const unitPrice = Number(product.price);
      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice,
        totalPrice,
        size: item.size,
      });
    }

    // Créer la commande
    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        status: 'PENDING',
        paymentStatus: 'PENDING',
        shippingStatus: 'NOT_SHIPPED',
        subtotal,
        shippingCost: 0,
        taxAmount: 0,
        discountAmount: 0,
        totalAmount: subtotal,
        currency: 'EUR',
        shippingAddress: shippingAddress,
        billingAddress: shippingAddress,
        items: { create: orderItems },
      },
    });

    // Vider le panier Redis
    const cookieStore = await cookies();
    const cartId = cookieStore.get('cartId')?.value;
    if (cartId) {
      await redis.del(`cart:${cartId}`);
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      orderNumber: order.orderNumber,
    });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: 'Erreur lors de la création de la commande' }, { status: 500 });
  }
}
