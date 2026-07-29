'use client';

import { useState } from 'react';
import { useCartStore } from '@/stores/cart';
import { Button } from '@/components/ui/button';
import { ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/types';

export default function AddToCartForm({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setCart, setIsOpen } = useCartStore();

  const sizes = Array.isArray(product.sizes) ? product.sizes : [];

  const handleAddToCart = async () => {
    if (!selectedSize || loading) return;
    setLoading(true);

    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          size: selectedSize,
          quantity,
        }),
      });

      if (!res.ok) throw new Error('Erreur panier');

      const data = await res.json();
      setCart(data.cart);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
      setIsOpen(true);
    } catch (err) {
      console.error('Erreur ajout au panier:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Sélecteur taille */}
      <div>
        <div className="flex justify-between mb-2">
          <label className="text-sm font-medium text-stone-700">Taille</label>
          <a href="/guide-des-tailles" className="text-xs text-amber-600 hover:underline">
            Guide des tailles
          </a>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`py-2.5 rounded-lg border text-sm font-medium transition-all ${
                selectedSize === size
                  ? 'border-amber-500 bg-amber-50 text-amber-700'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantité */}
      <div>
        <label className="text-sm font-medium text-stone-700 mb-2 block">Quantité</label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100"
          >
            −
          </button>
          <span className="w-10 text-center font-medium">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center text-stone-600 hover:bg-stone-100"
          >
            +
          </button>
        </div>
      </div>

      {/* Bouton ajout panier */}
      <Button
        onClick={handleAddToCart}
        disabled={!selectedSize || loading}
        size="lg"
        className="w-full h-14 rounded-full text-base font-medium bg-amber-500 hover:bg-amber-400 text-stone-900 disabled:opacity-50"
      >
        {added ? (
          <>
            <Check className="mr-2 h-5 w-5" /> Ajouté !
          </>
        ) : (
          <>
            <ShoppingBag className="mr-2 h-5 w-5" />
            {selectedSize ? 'Ajouter au panier' : 'Sélectionnez une taille'}
          </>
        )}
      </Button>

      {/* Livraison */}
      <p className="text-xs text-stone-400 text-center">
        Livraison offerte dès 150 € • Retours 30 jours
      </p>
    </div>
  );
}
