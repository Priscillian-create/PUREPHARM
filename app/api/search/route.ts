import { type NextRequest } from "next/server";
import { getCatalogProducts } from "@/lib/catalog";
import { apiOk } from "@/lib/api";

export async function GET(request: NextRequest) {
  const products = await getCatalogProducts();
  const query = request.nextUrl.searchParams.get("q")?.toLowerCase() ?? "";
  const category = request.nextUrl.searchParams.get("category")?.toLowerCase();
  const prescription = request.nextUrl.searchParams.get("prescription");
  const result = products.filter((product) => {
    const haystack = [product.name, product.brandName, product.genericName, product.category].join(" ").toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesCategory = !category || product.category.toLowerCase() === category;
    const matchesPrescription = !prescription || String(product.prescriptionRequired) === prescription;
    return matchesQuery && matchesCategory && matchesPrescription;
  });
  return apiOk(result);
}
