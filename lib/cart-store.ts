"use client";

import type { Product } from "@/lib/types";

export type CartItem = {
  product: Product;
  quantity: number;
};

const cartKey = "purela-cart";

export function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(cartKey);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  window.localStorage.setItem(cartKey, JSON.stringify(items));
  window.dispatchEvent(new Event("purela-cart-updated"));
}

export function addToCart(product: Product) {
  const items = readCart();
  const existing = items.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    items.push({ product, quantity: 1 });
  }
  writeCart(items);
}

export function updateCartQuantity(productId: string, quantity: number) {
  const next = readCart()
    .map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);
  writeCart(next);
}

export function removeFromCart(productId: string) {
  writeCart(readCart().filter((item) => item.product.id !== productId));
}
