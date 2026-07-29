'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';

interface CartItem {
  id: string;
  productId: string;
  size: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  product: {
    id: string;
    name: string;
    slug: string;
    image: string;
  };
}

interface Cart {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
}

export default function CartPageClient() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/cart')
      .then((r) => r.json())
      .then((data) => setCart(data.cart))
      .finally(() => setLoading(false));
  }, []);

  const updateQuantity = async (itemId: string, quantity: number) => {
    const res = await fetch('/api/cart', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, quantity }),
    });
    const data = await res.json();
    setCart(data.cart);
  };

  const removeItem = async (itemId: string) => {
    const res = await fetch('/api/cart', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId }),
    });
    const data = await res.json();
    setCart(data.cart);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-light text-stone-800 mb-8">Panier</h1>
        <p className="text-stone-400">Chargement...</p>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-3xl font-light text-stone-800 mb-4">Votre panier est vide</h1>
        <p className="text-stone-500 mb-8">Découvrez notre collection et trouvez votre style.</p>
        <ShoppingBag className="mx-auto h-16 w-16 text-stone-300 mb-6" />
        <Link href="/homme">
          <Button className="bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-full px-8 h-12">
            Découvrir la collection <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-light text-stone-800 mb-8">Panier ({cart.itemCount})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Liste articles */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div key={item.id} className="flex gap-4 p-4 bg-white border border-stone-200 rounded-lg">
              <div className="w-20 h-28 bg-stone-100 rounded shrink-0 flex items-center justify-center text-xs text-stone-400">
                {item.product.name.slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/produit/${item.product.slug}`} className="text-sm font-medium text-stone-800 hover:text-amber-600">
                  {item.product.name}
                </Link>
                <p className="text-xs text-stone-400 mt-1">Taille : {item.size}</p>
                <p className="text-sm font-semibold mt-2">{item.unitPrice.toLocaleString('fr-FR')} €</p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 border rounded-full">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1.5 hover:bg-stone-100 rounded-full transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-sm w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1.5 hover:bg-stone-100 rounded-full transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold">{item.totalPrice.toLocaleString('fr-FR')} €</span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Résumé */}
        <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 h-fit sticky top-24">
          <h2 className="font-medium text-stone-800 mb-4">Résumé</h2>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex justify-between">
              <span className="text-stone-500">Sous-total</span>
              <span>{cart.subtotal.toLocaleString('fr-FR')} €</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Livraison</span>
              <span className="text-stone-400">Calculée à l&apos;étape suivante</span>
            </div>
          </div>
          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between font-semibold text-base">
              <span>Total estimé</span>
              <span>{cart.subtotal.toLocaleString('fr-FR')} €</span>
            </div>
          </div>
          <Link href="/checkout">
            <Button className="w-full h-12 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-900">
              Commander <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <p className="text-xs text-stone-400 text-center mt-3">
            Livraison offerte dès 150 €
          </p>
        </div>
      </div>
    </div>
  );
}
