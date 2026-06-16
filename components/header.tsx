import Link from "next/link";
import { HeartPulse, Menu, ShieldCheck, UserRound } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { ProductSearch } from "@/components/product-search";
import { CartLink } from "@/components/cart-link";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/prescriptions", label: "Prescriptions" },
  { href: "/healthcare", label: "Health Tips" },
  { href: "/dashboard", label: "Dashboard" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur dark:border-white/10 dark:bg-[#07110d]/95">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-purela-ink dark:text-white">
          <span className="grid size-10 place-items-center rounded-md bg-purela-orange text-white">
            <HeartPulse size={22} />
          </span>
          <span className="leading-tight">
            PURELA
            <span className="block text-xs font-semibold tracking-widest text-purela-green">PHARMACY</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-purela-orange">
              {item.label}
            </Link>
          ))}
        </nav>

        <ProductSearch className="hidden min-w-0 flex-1 max-w-md md:block" />

        <div className="flex items-center gap-2">
          <Link aria-label="Compliance" href="/trust" className="hidden rounded-md p-2 text-purela-green hover:bg-purela-mint sm:inline-flex">
            <ShieldCheck size={20} />
          </Link>
          <CartLink />
          <Link aria-label="Account" href="/login" className="rounded-md p-2 text-purela-ink hover:bg-purela-cloud dark:text-white dark:hover:bg-white/10">
            <UserRound size={20} />
          </Link>
          <ButtonLink href="/shop" className="hidden sm:inline-flex">Order Now</ButtonLink>
          <button aria-label="Menu" className="rounded-md p-2 lg:hidden">
            <Menu size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
