import { ShopBrowser } from "@/components/shop-browser";
import { Section } from "@/components/ui";
import { getCatalogProducts, getCategoryGroups } from "@/lib/catalog";

export const metadata = {
  title: "Shop Medicines"
};

export const dynamic = "force-dynamic";

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const [products, categoryGroups] = await Promise.all([getCatalogProducts(), getCategoryGroups()]);

  return (
    <main className="bg-purela-cloud/60 pb-12 dark:bg-[#07110d]">
      <Section eyebrow="Catalog" title="Search Medicines, Brands, Generics, and Categories">
        <ShopBrowser products={products} categoryGroups={categoryGroups} initialQuery={q ?? ""} />
      </Section>
    </main>
  );
}
