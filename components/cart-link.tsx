"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { readCart } from "@/lib/cart-store";

export function CartLink() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const sync = () => setCount(readCart().reduce((sum, item) => sum + item.quantity, 0));
    sync();
    window.addEventListener("purela-cart-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("purela-cart-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return (
    <Link aria-label={`Cart with ${count} items`} href="/cart" className="relative rounded-md p-2 text-purela-ink hover:bg-purela-cloud dark:text-white dark:hover:bg-white/10">
      <ShoppingCart size={20} />
      {count > 0 ? (
        <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-purela-orange px-1 text-[11px] font-black leading-5 text-white">
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
