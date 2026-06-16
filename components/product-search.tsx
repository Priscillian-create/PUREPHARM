"use client";

import { Search, ShoppingCart } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { addToCart } from "@/lib/cart-store";
import type { Product } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function ProductSearch({ className = "", initialProducts = [] }: { className?: string; initialProducts?: Product[] }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialProducts.length > 0) return;
    let active = true;
    fetch("/api/products")
      .then((response) => response.json())
      .then((payload) => {
        if (active) setProducts(payload.data ?? []);
      })
      .catch(() => {
        if (active) setProducts([]);
      });
    return () => {
      active = false;
    };
  }, [initialProducts.length]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const matches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return products
      .filter((product) =>
        [product.name, product.brandName, product.genericName, product.category, product.sku]
          .join(" ")
          .toLowerCase()
          .includes(normalized)
      )
      .slice(0, 8);
  }, [products, query]);

  function addProduct(product: Product) {
    addToCart(product);
    setMessage(`${product.name} added to cart`);
    setQuery("");
    setOpen(false);
    window.setTimeout(() => setMessage(""), 2200);
  }

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <div className="flex min-w-0 items-center rounded-md border border-black/10 bg-purela-cloud px-3 py-2 dark:border-white/10 dark:bg-white/5">
        <Search size={18} className="text-slate-400" />
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none"
          placeholder="Type product name to add to cart"
        />
      </div>
      {message ? (
        <div className="absolute left-0 top-[calc(100%+0.5rem)] z-50 rounded-md bg-purela-green px-3 py-2 text-xs font-bold text-white shadow-soft">
          {message}
        </div>
      ) : null}
      {open && query.trim() ? (
        <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-md border border-black/10 bg-white shadow-soft dark:border-white/10 dark:bg-[#07110d]">
          {matches.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => addProduct(product)}
              className="grid w-full grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-black/5 p-3 text-left hover:bg-purela-cloud dark:border-white/10 dark:hover:bg-white/10"
            >
              <img src={product.image} alt="" className="size-11 rounded-md object-cover" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold">{product.name}</span>
                <span className="block truncate text-xs text-slate-500 dark:text-slate-300">{product.category} · {formatCurrency(product.sellingPrice)}</span>
              </span>
              <ShoppingCart size={18} className="text-purela-green" />
            </button>
          ))}
          {matches.length === 0 ? (
            <div className="p-3 text-sm text-slate-500 dark:text-slate-300">No matching products.</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
