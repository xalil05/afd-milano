'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, CheckCircle, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

interface Cart { items: { id: string; product: { name: string; slug: string }; size: string; quantity: number; totalPrice: number }[]; itemCount: number; subtotal: number; }

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export default function CheckoutClient() {
  const router = useRouter();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState<ShippingInfo>({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', postalCode: '', country: 'FR',
  });

  useEffect(() => {
    fetch('/api/cart').then(r => r.json()).then(d => setCart(d.cart)).finally(() => setLoading(false));
  }, []);

  const updateField = (field: keyof ShippingInfo, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!cart || cart.items.length === 0) return;
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          shippingAddress: form,
          items: cart.items.map(i => ({
            productId: i.id.split('_')[0],
            size: i.size,
            quantity: i.quantity,
            unitPrice: i.totalPrice / i.quantity,
          })),
        }),
      });

      if (!res.ok) throw new Error('Erreur lors de la commande');
      
      const data = await res.json();
      setOrderId(data.orderId || data.orderNumber || 'CMD-' + Date.now());
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container mx-auto px-6 py-12"><p className="text-stone-400">Chargement...</p></div>;

  if (orderId) {
    return (
      <div className="container mx-auto px-6 py-20 max-w-lg text-center">
        <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" />
        <h1 className="text-2xl font-light text-stone-800 mb-2">Commande confirmée !</h1>
        <p className="text-stone-500 mb-2">N° {orderId}</p>
        <p className="text-stone-400 text-sm mb-8">
          Un email de confirmation sera envoyé à {form.email} dès que le système de paiement sera activé.
        </p>
        <p className="text-xs text-amber-600 bg-amber-50 rounded-lg p-3 mb-8">
          ⚠️ Mode démonstration — Aucun paiement n&apos;a été effectué. 
          Stripe sera activé avant la mise en production.
        </p>
        <Link href="/">
          <Button variant="outline" className="rounded-full">Retour à l&apos;accueil</Button>
        </Link>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-stone-300 mb-4" />
        <h1 className="text-xl font-light text-stone-800 mb-4">Votre panier est vide</h1>
        <Link href="/homme">
          <Button className="bg-amber-500 hover:bg-amber-400 text-stone-900 rounded-full">
            Découvrir la collection <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-3xl font-light text-stone-800 mb-8">Finaliser la commande</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-stone-200 rounded-lg p-6 space-y-4">
            <h2 className="font-medium text-stone-800">Informations de livraison</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Prénom *</label>
                <Input required value={form.firstName} onChange={e => updateField('firstName', e.target.value)} placeholder="Jean" />
              </div>
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Nom *</label>
                <Input required value={form.lastName} onChange={e => updateField('lastName', e.target.value)} placeholder="Dupont" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Email *</label>
                <Input required type="email" value={form.email} onChange={e => updateField('email', e.target.value)} placeholder="jean@email.com" />
              </div>
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Téléphone</label>
                <Input value={form.phone} onChange={e => updateField('phone', e.target.value)} placeholder="+33 6 12 34 56 78" />
              </div>
            </div>
            <div>
              <label className="text-sm text-stone-600 mb-1 block">Adresse *</label>
              <Input required value={form.address} onChange={e => updateField('address', e.target.value)} placeholder="123 rue de Milan" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Ville *</label>
                <Input required value={form.city} onChange={e => updateField('city', e.target.value)} placeholder="Paris" />
              </div>
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Code postal *</label>
                <Input required value={form.postalCode} onChange={e => updateField('postalCode', e.target.value)} placeholder="75001" />
              </div>
              <div>
                <label className="text-sm text-stone-600 mb-1 block">Pays</label>
                <Input value={form.country} onChange={e => updateField('country', e.target.value)} placeholder="FR" />
              </div>
            </div>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <Button
            type="submit"
            disabled={submitting}
            size="lg"
            className="w-full h-14 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-900 text-base font-medium"
          >
            {submitting ? 'Enregistrement...' : 'Confirmer la commande'}
          </Button>

          <p className="text-xs text-stone-400 text-center">
            ⚠️ Mode démonstration — aucun paiement réel. Stripe sera activé avant la production.
          </p>
        </form>

        {/* Résumé commande */}
        <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 h-fit sticky top-24">
          <h2 className="font-medium text-stone-800 mb-4">Votre commande</h2>
          <div className="space-y-3 mb-4">
            {cart.items.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-stone-600 truncate max-w-[200px]">
                  {item.product.name} ×{item.quantity}
                </span>
                <span className="font-medium shrink-0 ml-2">
                  {item.totalPrice.toLocaleString('fr-FR')} €
                </span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-stone-500">Sous-total</span>
              <span>{cart.subtotal.toLocaleString('fr-FR')} €</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Livraison</span>
              <span className="text-green-600 font-medium">Offerte</span>
            </div>
          </div>
          <div className="border-t pt-3 mt-3 flex justify-between font-semibold text-base">
            <span>Total</span>
            <span>{cart.subtotal.toLocaleString('fr-FR')} €</span>
          </div>
        </div>
      </div>
    </div>
  );
}
