"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { readCart, type CartItem } from "@/lib/cart-store";
import { formatCurrency } from "@/lib/utils";

function getWhatsAppUrl(items: CartItem[]) {
  const phone = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "2347037850121").replace(/\D/g, "");
  const subtotal = items.reduce((sum, item) => sum + (item.product.discountPrice ?? item.product.sellingPrice) * item.quantity, 0);
  const lines = items.length
    ? items.map((item) => `- ${item.product.name} x${item.quantity} (${formatCurrency((item.product.discountPrice ?? item.product.sellingPrice) * item.quantity)})`)
    : ["- I would like to place an order from PURELA PHARMACY."];
  const message = [
    "Hello PURELA PHARMACY, I would like to complete my checkout.",
    "",
    "Order items:",
    ...lines,
    "",
    `Subtotal: ${formatCurrency(subtotal)}`,
    "",
    "Please confirm availability, delivery fee, and payment instructions."
  ].join("\n");

  const encoded = encodeURIComponent(message);
  return phone ? `https://wa.me/${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function WhatsAppCheckout() {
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

  const href = useMemo(() => getWhatsAppUrl(items), [items]);

  return (
    <div className="mt-6 rounded-md border border-purela-green/25 bg-purela-mint p-4 dark:border-purela-green/40 dark:bg-white/5">
      <p className="text-sm font-bold text-purela-ink dark:text-white">WhatsApp checkout is currently the only available payment method.</p>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
        Tap the button below to send your order to PURELA PHARMACY. A pharmacist will confirm availability, delivery fee, and payment instructions before dispatch.
      </p>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-purela-green px-5 text-sm font-black text-white transition hover:bg-green-700 sm:w-auto"
      >
        <MessageCircle size={20} />
        Continue Checkout on WhatsApp
      </a>
    </div>
  );
}
