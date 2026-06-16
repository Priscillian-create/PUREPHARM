import { getCatalogProducts } from "@/lib/catalog";
import { apiOk } from "@/lib/api";

export async function GET() {
  const products = await getCatalogProducts();
  return apiOk(products);
}
