"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

async function requireAdmin() {
  const session = await auth();
  if (!["ADMIN", "SUPER_ADMIN"].includes(session?.user?.role ?? "")) {
    throw new Error("Admin access required.");
  }
}

export async function createCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const parentIdValue = String(formData.get("parentId") ?? "");
  const parentId = parentIdValue ? parentIdValue : null;
  if (!name) throw new Error("Category name is required.");

  await prisma.category.upsert({
    where: { slug: slugify(name) },
    update: { name, parentId },
    create: { name, slug: slugify(name), parentId }
  });

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin");
}

export async function createProduct(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "");
  const sellingPrice = Number(formData.get("sellingPrice") ?? 0);
  if (!name || !categoryId || sellingPrice < 0) {
    throw new Error("Product name, category, and valid price are required.");
  }

  const sku = String(formData.get("sku") ?? "").trim() || `PURELA-${Date.now()}`;
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();

  await prisma.product.create({
    data: {
      name,
      genericName: String(formData.get("genericName") ?? "").trim(),
      brandName: String(formData.get("brandName") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim() || "Product details will be updated by the pharmacy team.",
      images: imageUrl ? [imageUrl] : undefined,
      sku,
      barcode: null,
      categoryId,
      manufacturer: "",
      batchNumber: "",
      expiryDate: new Date(),
      stockQuantity: Number(formData.get("stockQuantity") ?? 0),
      sellingPrice,
      discountPrice: null,
      prescriptionRequired: formData.get("prescriptionRequired") === "on",
      dosageInformation: "",
      sideEffects: "",
      storageInformation: ""
    }
  });

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin");
  revalidatePath("/api/products");
}

export async function updateProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "");
  const sellingPrice = Number(formData.get("sellingPrice") ?? 0);
  if (!id || !name || !categoryId || sellingPrice < 0) {
    throw new Error("Product, category, and valid price are required.");
  }

  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  await prisma.product.update({
    where: { id },
    data: {
      name,
      genericName: String(formData.get("genericName") ?? "").trim(),
      brandName: String(formData.get("brandName") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim() || "Product details will be updated by the pharmacy team.",
      images: imageUrl ? [imageUrl] : undefined,
      categoryId,
      stockQuantity: Number(formData.get("stockQuantity") ?? 0),
      sellingPrice,
      prescriptionRequired: formData.get("prescriptionRequired") === "on"
    }
  });

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin");
  revalidatePath(`/admin/products/${id}/edit`);
  revalidatePath("/api/products");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Product id is required.");

  await prisma.product.delete({ where: { id } });

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/admin");
  revalidatePath("/api/products");
}
