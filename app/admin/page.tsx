import { Boxes, Layers3, PackagePlus, Pill } from "lucide-react";
import Link from "next/link";
import { createCategory, createProduct, deleteProduct } from "@/app/admin/actions";
import { SubmitButton } from "@/components/submit-button";
import { StatCard } from "@/components/ui";
import { getAdminCatalog } from "@/lib/catalog";
import { formatCurrency } from "@/lib/utils";

export const metadata = {
  title: "Admin Dashboard"
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const { products, categories, counts } = await getAdminCatalog();

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Admin Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Products" value={String(counts.products)} hint="Live TiDB count" />
        <StatCard label="Categories" value={String(counts.categories)} hint="Live TiDB count" />
        <StatCard label="Orders" value={String(counts.orders)} hint="Live TiDB count" />
        <StatCard label="Prescriptions" value={String(counts.prescriptions)} hint="Live TiDB count" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[360px_1fr]">
        <section className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
          <div className="flex items-center gap-2">
            <Layers3 className="text-purela-orange" size={22} />
            <h2 className="text-xl font-bold">Add Category</h2>
          </div>
          <form action={createCategory} className="mt-5 space-y-4">
            <label className="block text-sm font-semibold">
              Category name
              <input name="name" required className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
            </label>
            <label className="block text-sm font-semibold">
              Parent category
              <select name="parentId" className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]">
                <option value="">Top-level category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <SubmitButton pendingText="Saving..." variant="green">Save Category</SubmitButton>
          </form>
        </section>

        <section className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
          <div className="flex items-center gap-2">
            <PackagePlus className="text-purela-orange" size={22} />
            <h2 className="text-xl font-bold">Add Product</h2>
          </div>
          <form action={createProduct} className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              ["name", "Product name", "text", true],
              ["brandName", "Brand name", "text", false],
              ["sku", "SKU", "text", false],
              ["stockQuantity", "Stock quantity", "number", false],
              ["sellingPrice", "Price (₦)", "number", true],
              ["imageUrl", "Product image URL", "url", false]
            ].map(([name, label, type, required]) => (
              <label key={name as string} className="block text-sm font-semibold">
                {label as string}
                <input name={name as string} type={type as string} required={Boolean(required)} step={type === "number" ? "0.01" : undefined} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
              </label>
            ))}
            <label className="block text-sm font-semibold">
              Category
              <select name="categoryId" required className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]">
                <option value="">Choose category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <label className="flex items-center gap-3 rounded-md border border-black/10 px-3 py-2 text-sm font-semibold dark:border-white/10">
              <input name="prescriptionRequired" type="checkbox" />
              Prescription required
            </label>
            {[
              ["description", "Description"],
              ["genericName", "Generic name or active ingredient"]
            ].map(([name, label]) => (
              <label key={name} className="block text-sm font-semibold md:col-span-2">
                {label}
                <textarea name={name} className="mt-2 min-h-24 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
              </label>
            ))}
            <SubmitButton pendingText="Saving product..." className="md:w-fit">Save Product</SubmitButton>
          </form>
        </section>
      </div>

      <section className="mt-8 rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
        <div className="flex items-center gap-2">
          <Boxes className="text-purela-orange" size={22} />
          <h2 className="text-xl font-bold">Products</h2>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="py-3">Name</th>
                <th>Category</th>
                <th>SKU</th>
                <th>Stock</th>
                <th>Price</th>
                <th>Rx</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-black/5 dark:border-white/10">
                  <td className="py-4 font-bold">{product.name}</td>
                  <td>{product.category?.name ?? "Uncategorized"}</td>
                  <td>{product.sku}</td>
                  <td>{product.stockQuantity}</td>
                  <td>{formatCurrency(Number(product.discountPrice ?? product.sellingPrice))}</td>
                  <td>{product.prescriptionRequired ? "Yes" : "No"}</td>
                  <td>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/admin/products/${product.id}/edit`} className="inline-flex min-h-9 items-center rounded-md bg-purela-ink px-3 text-xs font-bold text-white">
                        Edit
                      </Link>
                      <form action={deleteProduct}>
                        <input type="hidden" name="id" value={product.id} />
                        <SubmitButton pendingText="Deleting..." variant="danger" className="min-h-9 px-3 text-xs">
                          Delete
                        </SubmitButton>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No products yet. Add your first product above.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <section className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
          <Pill className="text-purela-orange" size={24} />
          <h2 className="mt-4 font-bold">Prescription Review</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Uploaded prescriptions will appear here once customers submit them.</p>
        </section>
        <section className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
          <Boxes className="text-purela-orange" size={24} />
          <h2 className="mt-4 font-bold">Inventory</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Product stock, price, expiry, and Rx requirements are managed from this admin page.</p>
        </section>
      </div>
    </main>
  );
}
