"use client";

import { Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { CategoryGroup, Product } from "@/lib/types";

export function ShopBrowser({ products, categoryGroups, initialQuery = "" }: { products: Product[]; categoryGroups: CategoryGroup[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState("");
  const [rx, setRx] = useState("");

  const categories = useMemo(() => {
    const values = new Set<string>();
    products.forEach((product) => values.add(product.category));
    categoryGroups.forEach((group) => {
      values.add(group.name);
      group.subcategories.forEach((subcategory) => values.add(subcategory));
    });
    return Array.from(values).filter(Boolean).sort();
  }, [categoryGroups, products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const haystack = [product.name, product.brandName, product.genericName, product.category, product.sku].join(" ").toLowerCase();
      const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);
      const matchesCategory = !category || product.category === category;
      const matchesRx = !rx || String(product.prescriptionRequired) === rx;
      return matchesQuery && matchesCategory && matchesRx;
    });
  }, [category, products, query, rx]);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
        <div className="flex items-center gap-2 font-bold">
          <Filter size={19} className="text-purela-orange" />
          Filters
        </div>
        <label className="mt-4 block text-sm font-semibold text-slate-600 dark:text-slate-300">
          Category
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-[#07110d]">
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="mt-4 block text-sm font-semibold text-slate-600 dark:text-slate-300">
          Prescription
          <select value={rx} onChange={(event) => setRx(event.target.value)} className="mt-2 w-full rounded-md border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-[#07110d]">
            <option value="">All products</option>
            <option value="true">Prescription required</option>
            <option value="false">No prescription required</option>
          </select>
        </label>
        <button onClick={() => { setQuery(""); setCategory(""); setRx(""); }} className="mt-5 min-h-10 w-full rounded-md border border-black/10 text-sm font-bold dark:border-white/10">
          Clear Filters
        </button>
      </aside>
      <div>
        <div className="mb-5 flex items-center rounded-md bg-white px-4 py-3 shadow-soft dark:bg-white/5">
          <Search className="text-purela-green" size={20} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-w-0 flex-1 bg-transparent px-3 outline-none" placeholder="Type to show products instantly" />
        </div>
        <div className="mb-5 flex flex-wrap gap-2">
          {categoryGroups.slice(0, 8).map((group) => (
            <button key={group.name} onClick={() => setCategory(group.name)} className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-purela-ink shadow-sm dark:bg-white/5 dark:text-white">
              {group.name}
            </button>
          ))}
        </div>
        {filteredProducts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-md bg-white p-6 text-slate-500 shadow-soft dark:bg-white/5 dark:text-slate-300">
            No products match your search.
          </div>
        )}
      </div>
    </div>
  );
}
