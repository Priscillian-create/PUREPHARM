"use client";

import { Minus, Plus, Trash2, Truck } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui";
import { readCart, removeFromCart, type CartItem, updateCartQuantity } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";

export function CartView() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(readCart());
    sync();
    window.addEventListener("purela-cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("purela-cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + (item.product.discountPrice ?? item.product.sellingPrice) * item.quantity, 0),
    [items]
  );
  const delivery = subtotal > 0 ? 1500 : 0;

  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
      <section>
        <h1 className="text-3xl font-black">Shopping Cart</h1>
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <article key={item.product.id} className="grid gap-4 rounded-md border border-black/5 bg-white p-4 shadow-soft sm:grid-cols-[1fr_auto] dark:border-white/10 dark:bg-white/5">
              <div>
                <p className="font-bold">{item.product.name}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{item.product.category}</p>
                <p className="mt-2 font-bold">{formatCurrency(item.product.discountPrice ?? item.product.sellingPrice)}</p>
              </div>
              <div className="flex items-center justify-between gap-5">
                <div className="flex items-center rounded-md border border-black/10 dark:border-white/10">
                  <button aria-label="Decrease quantity" onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)} className="p-2"><Minus size={16} /></button>
                  <span className="min-w-10 px-3 text-center font-bold">{item.quantity}</span>
                  <button aria-label="Increase quantity" onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)} className="p-2"><Plus size={16} /></button>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} className="grid size-10 place-items-center rounded-md bg-red-600 text-white" aria-label={`Remove ${item.product.name}`}>
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}
          {items.length === 0 ? (
            <div className="rounded-md border border-black/5 bg-white p-6 text-slate-500 shadow-soft dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
              Your cart is empty. Add products from the shop.
            </div>
          ) : null}
        </div>
      </section>
      <aside className="h-fit rounded-md bg-purela-cloud p-5 shadow-soft dark:bg-white/5">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <div className="mt-5 space-y-3 text-sm">
          <p className="flex justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></p>
          <p className="flex justify-between"><span>Delivery fee</span><span>{formatCurrency(delivery)}</span></p>
          <p className="flex justify-between text-lg font-black"><span>Total</span><span>{formatCurrency(subtotal + delivery)}</span></p>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-purela-green"><Truck size={18} /> Same-day, scheduled, and nationwide delivery</p>
        <ButtonLink href="/checkout" className="mt-5 w-full">Checkout</ButtonLink>
      </aside>
    </main>
  );
}
