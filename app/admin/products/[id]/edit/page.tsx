import Link from "next/link";
import { notFound } from "next/navigation";
import { updateProduct } from "@/app/admin/actions";
import { SubmitButton } from "@/components/submit-button";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function getFirstImage(images: unknown) {
  if (Array.isArray(images) && typeof images[0] === "string") return images[0];
  return "";
}

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } })
  ]);

  if (!product) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold uppercase text-purela-green">Admin</p>
          <h1 className="text-3xl font-black">Edit Product</h1>
        </div>
        <Link href="/admin" className="rounded-md border border-black/10 px-4 py-2 text-sm font-bold dark:border-white/10">
          Back to Admin
        </Link>
      </div>

      <form action={updateProduct} className="mt-8 grid gap-4 rounded-md bg-white p-5 shadow-soft md:grid-cols-2 dark:bg-white/5">
        <input type="hidden" name="id" value={product.id} />
        <label className="block text-sm font-semibold">
          Product name
          <input name="name" required defaultValue={product.name} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <label className="block text-sm font-semibold">
          Brand name
          <input name="brandName" defaultValue={product.brandName} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <label className="block text-sm font-semibold">
          Stock quantity
          <input name="stockQuantity" type="number" defaultValue={product.stockQuantity} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <label className="block text-sm font-semibold">
          Price (NGN)
          <input name="sellingPrice" type="number" step="0.01" required defaultValue={Number(product.sellingPrice)} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <label className="block text-sm font-semibold">
          Product image URL
          <input name="imageUrl" type="url" defaultValue={getFirstImage(product.images)} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <label className="block text-sm font-semibold">
          Category
          <select name="categoryId" required defaultValue={product.categoryId ?? ""} className="mt-2 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]">
            <option value="">Choose category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-3 rounded-md border border-black/10 px-3 py-2 text-sm font-semibold dark:border-white/10">
          <input name="prescriptionRequired" type="checkbox" defaultChecked={product.prescriptionRequired} />
          Prescription required
        </label>
        <label className="block text-sm font-semibold md:col-span-2">
          Description
          <textarea name="description" defaultValue={product.description} className="mt-2 min-h-24 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <label className="block text-sm font-semibold md:col-span-2">
          Generic name or active ingredient
          <textarea name="genericName" defaultValue={product.genericName} className="mt-2 min-h-24 w-full rounded-md border border-black/10 px-3 py-2 dark:border-white/10 dark:bg-[#07110d]" />
        </label>
        <SubmitButton pendingText="Saving changes..." className="md:w-fit">Save Changes</SubmitButton>
      </form>
    </main>
  );
}
