"use client";

import { Heart, Pill, ShoppingCart, Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { addToCart } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  function handleAdd() {
    addToCart(product);
  }

  return (
    <article onClick={handleAdd} className="cursor-pointer overflow-hidden rounded-md border border-black/5 bg-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/5">
      <div className="relative aspect-[4/3] bg-purela-cloud">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
        <button onClick={(event) => event.stopPropagation()} aria-label="Save to wishlist" className="absolute right-3 top-3 grid size-9 place-items-center rounded-md bg-white text-purela-green shadow">
          <Heart size={18} />
        </button>
        {product.prescriptionRequired ? (
          <span className="absolute left-3 top-3 rounded-md bg-purela-orange px-2 py-1 text-xs font-bold text-white">Rx</span>
        ) : null}
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-purela-green">
          <Pill size={15} />
          {product.category}
        </div>
        <h3 className="min-h-12 text-base font-bold text-purela-ink dark:text-white">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-300">{product.genericName} by {product.brandName}</p>
        {product.reviews > 0 ? (
          <div className="mt-3 flex items-center gap-2 text-sm">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold">{product.rating}</span>
            <span className="text-slate-400">({product.reviews})</span>
          </div>
        ) : null}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-bold text-purela-ink dark:text-white">{formatCurrency(product.discountPrice ?? product.sellingPrice)}</p>
            {product.discountPrice ? <p className="text-xs text-slate-400 line-through">{formatCurrency(product.sellingPrice)}</p> : null}
          </div>
          <button onClick={(event) => { event.stopPropagation(); handleAdd(); }} aria-label={`Add ${product.name} to cart`} className="grid size-11 place-items-center rounded-md bg-purela-green text-white hover:bg-green-700">
            <ShoppingCart size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}
