// Page Panier
import { Metadata } from 'next';
import CartPageClient from './CartPageClient';

export const metadata: Metadata = {
  title: 'Panier — AFD MILANO',
};

export default function CartPage() {
  return <CartPageClient />;
}
