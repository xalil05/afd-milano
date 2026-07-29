"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";

interface ProductCardProps {
  product: {
    slug: string;
    name: string;
    price: number;
    comparePrice?: number;
    images: { url: string; alt: string; isPrimary: boolean }[];
  };
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : null;

  return (
    <Link
      href={`/produit/${product.slug}`}
      className={`group block ${className ?? ""}`}
    >
      <div className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden mb-3">
        {primaryImage?.url ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
            Image à venir
          </div>
        )}

        {discount && (
          <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
            -{discount}%
          </span>
        )}

        <button
          className="absolute top-2 right-2 p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
          onClick={(e) => {
            e.preventDefault();
          }}
          aria-label="Ajouter aux favoris"
        >
          <Heart size={16} />
        </button>
      </div>

      <h3 className="text-sm font-medium truncate">{product.name}</h3>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-sm font-semibold">{product.price.toFixed(2)}€</span>
        {product.comparePrice && (
          <span className="text-xs text-muted-foreground line-through">
            {product.comparePrice.toFixed(2)}€
          </span>
        )}
      </div>
    </Link>
  );
}
