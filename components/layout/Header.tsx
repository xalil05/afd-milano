"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { useCartStore } from "@/stores/cart";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const navLinks = [
  { href: "/homme", label: "Homme" },
  { href: "/femme", label: "Femme" },
  { href: "/nouveautes", label: "Nouveautés" },
  { href: "/best-sellers", label: "Best-Sellers" },
  { href: "/promotions", label: "Promotions" },
];

export function Header() {
  const { data: session } = useSession();
  const { setIsOpen, cart } = useCartStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = cart?.itemCount ?? 0;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-center text-xs py-1.5 px-4">
        Livraison offerte dès 80€ d&apos;achat — Paiement 3x sans frais
      </div>

      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Mobile hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} />
          </Button>
          <SheetContent side="left" className="w-72">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-3 mt-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium py-1 hover:text-primary transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="my-2" />
              <Link
                href="/a-propos"
                className="text-sm text-muted-foreground py-1 hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                À propos
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted-foreground py-1 hover:text-foreground"
                onClick={() => setMobileOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity"
        >
          AFD MILANO
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Rechercher">
            <Search size={18} />
          </Button>

          <Link href={session ? "/compte" : "/auth/connexion"}>
            <Button variant="ghost" size="icon" aria-label="Compte">
              <User size={18} />
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setIsOpen(true)}
            aria-label="Panier"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
