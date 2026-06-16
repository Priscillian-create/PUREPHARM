import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CategoryGroup, Product } from "@/lib/types";

type DbProduct = Prisma.ProductGetPayload<{ include: { category: true } }>;

const fallbackImage = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80";
const dbTimeoutMs = 8000;

async function withDbTimeout<T>(operation: Promise<T>, fallback: T): Promise<T> {
  try {
    return await Promise.race([
      operation,
      new Promise<T>((resolve) => {
        setTimeout(() => resolve(fallback), dbTimeoutMs);
      })
    ]);
  } catch (error) {
    console.error("Database read failed", error);
    return fallback;
  }
}

function getFirstImage(images: Prisma.JsonValue | null) {
  if (Array.isArray(images) && typeof images[0] === "string") return images[0];
  return fallbackImage;
}

export function toProduct(product: DbProduct): Product {
  return {
    id: product.id,
    name: product.name,
    genericName: product.genericName,
    brandName: product.brandName,
    description: product.description,
    image: getFirstImage(product.images),
    sku: product.sku,
    barcode: product.barcode ?? "",
    category: product.category?.name ?? "Uncategorized",
    manufacturer: product.manufacturer,
    batchNumber: product.batchNumber,
    expiryDate: product.expiryDate.toISOString(),
    stockQuantity: product.stockQuantity,
    sellingPrice: Number(product.sellingPrice),
    discountPrice: product.discountPrice ? Number(product.discountPrice) : undefined,
    prescriptionRequired: product.prescriptionRequired,
    dosageInformation: product.dosageInformation ?? "",
    sideEffects: product.sideEffects ?? "",
    storageInformation: product.storageInformation ?? "",
    rating: 0,
    reviews: 0
  };
}

export async function getCatalogProducts() {
  const products = await withDbTimeout(
    prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: "desc" }
    }),
    [] as DbProduct[]
  );
  return products.map(toProduct);
}

export async function getCategoryGroups(): Promise<CategoryGroup[]> {
  const categories = await withDbTimeout(
    prisma.category.findMany({
      include: { children: true },
      where: { parentId: null },
      orderBy: { name: "asc" }
    }),
    [] as Prisma.CategoryGetPayload<{ include: { children: true } }>[]
  );

  return categories.map((category) => ({
    name: category.name,
    subcategories: category.children.map((child) => child.name).sort()
  }));
}

export async function getAdminCatalog() {
  const [products, categories, counts] = await withDbTimeout(Promise.all([
    prisma.product.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.order.count(),
      prisma.prescription.count()
    ])
  ]), [
    [] as DbProduct[],
    [] as Prisma.CategoryGetPayload<Record<string, never>>[],
    [0, 0, 0, 0]
  ]);

  return {
    products,
    categories,
    counts: {
      products: counts[0],
      categories: counts[1],
      orders: counts[2],
      prescriptions: counts[3]
    }
  };
}
