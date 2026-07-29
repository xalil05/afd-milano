"use client";

import { useCartStore } from "@/stores/cart";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function CartDrawer() {
  const { cart, isOpen, setIsOpen } = useCartStore();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full max-w-md flex flex-col p-0">
        <SheetHeader className="px-4 h-14 border-b flex flex-row items-center justify-between space-y-0">
          <SheetTitle className="flex items-center gap-2 font-semibold text-base">
            <ShoppingBag size={18} />
            Panier
            {cart && cart.itemCount > 0 && (
              <span className="text-sm text-muted-foreground font-normal">
                ({cart.itemCount})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {!cart || cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
              <ShoppingBag size={40} strokeWidth={1} />
              <p className="text-sm">Votre panier est vide</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOpen(false)}
              >
                Continuer mes achats
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 pb-4 border-b last:border-0"
                >
                  <div className="w-20 h-28 bg-muted rounded-lg shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Taille : {item.size}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 border rounded-full">
                        <button className="p-1.5 hover:bg-muted rounded-full transition-colors">
                          <Minus size={12} />
                        </button>
                        <span className="text-sm w-7 text-center">
                          {item.quantity}
                        </span>
                        <button className="p-1.5 hover:bg-muted rounded-full transition-colors">
                          <Plus size={12} />
                        </button>
                      </div>
                      <p className="text-sm font-semibold">
                        {item.totalPrice.toFixed(2)}€
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart && cart.items.length > 0 && (
          <div className="border-t px-4 py-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Sous-total</span>
              <span className="font-semibold">{cart.subtotal.toFixed(2)}€</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Livraison estimée à l&apos;étape suivante
            </p>
            <Link href="/panier" onClick={() => setIsOpen(false)}>
              <Button className="w-full">Voir le panier</Button>
            </Link>
            <Link href="/checkout" onClick={() => setIsOpen(false)}>
              <Button variant="outline" className="w-full">
                Commander
              </Button>
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
