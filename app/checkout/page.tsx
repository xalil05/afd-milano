// Page Checkout — Formulaire livraison, confirmation commande (mock, sans Stripe)
import { Metadata } from 'next';
import CheckoutClient from './CheckoutClient';

export const metadata: Metadata = {
  title: 'Commander — AFD MILANO',
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
