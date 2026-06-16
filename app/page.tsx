import { Activity, BadgeCheck, Bike, Bot, CalendarClock, MessageCircle, ShieldCheck, Smartphone, Truck } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductSearch } from "@/components/product-search";
import { ButtonLink, Section } from "@/components/ui";
import { healthcareTips } from "@/lib/data";
import { getCatalogProducts, getCategoryGroups } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, categoryGroups] = await Promise.all([getCatalogProducts(), getCategoryGroups()]);
  const heroTrustItems = [
    ["Fast Delivery", Truck],
    ["Genuine Medications", BadgeCheck],
    ["Licensed Pharmacists", Activity]
  ] as const;
  const careFeatures = [
    ["Medicine reminders", CalendarClock, "Refill alerts and dose schedules."],
    ["Live pharmacist chat", MessageCircle, "Ask questions before checkout."],
    ["Same-day delivery", Bike, "Local delivery and scheduled windows."],
    ["Mobile app ready", Smartphone, "Responsive experience across screens."]
  ] as const;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: "PURELA PHARMACY",
    description: "Trusted online pharmacy for genuine medications, prescription review, and fast delivery.",
    url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    medicalSpecialty: "Pharmacy"
  };

  return (
    <main className="bg-white dark:bg-[#07110d]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-purela-cloud dark:bg-[#0b1a14]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
          <div className="flex flex-col justify-center">
            <div className="mb-5 flex w-fit items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-purela-green shadow-sm dark:bg-white/10">
              <ShieldCheck size={18} />
              Licensed pharmacists review every Rx order
            </div>
            <h1 className="text-4xl font-black leading-tight text-purela-ink dark:text-white sm:text-5xl lg:text-6xl">PURELA PHARMACY</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              A pharmacy storefront ready for your real medicines, prescription uploads, and customer orders.
            </p>
            <div className="mt-6 max-w-2xl">
              <ProductSearch initialProducts={products} />
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Type a product name, then click it to add it to cart.</p>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/shop">Search Medicines</ButtonLink>
              <ButtonLink href="/prescriptions" variant="secondary">Upload Prescription</ButtonLink>
            </div>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {heroTrustItems.map(([label, Icon]) => (
                <div key={label} className="flex items-center gap-3 rounded-md bg-white p-3 shadow-sm dark:bg-white/5">
                  <Icon className="text-purela-orange" size={22} />
                  <span className="text-sm font-bold">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[390px] overflow-hidden rounded-md bg-white shadow-soft dark:bg-white/5">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(249,115,22,0.18),rgba(22,163,74,0.12))]" />
            <div className="relative p-5 sm:p-7">
              <div className="rounded-md bg-white p-5 shadow-soft dark:bg-[#10231a]">
                <p className="text-sm font-bold text-purela-green">AI Medicine Search Assistant</p>
                <div className="mt-3 flex items-center gap-3 rounded-md border border-black/10 px-4 py-3 dark:border-white/10">
                  <Bot className="text-purela-orange" />
                  <span className="text-sm text-slate-500 dark:text-slate-300">Find safe alternatives, refills, and wellness products.</span>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {products.slice(0, 4).map((product) => (
                  <div key={product.id} className="rounded-md bg-white p-4 shadow-soft dark:bg-[#10231a]">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-300">{product.category}</p>
                    <p className="mt-1 text-sm font-bold">{product.name}</p>
                  </div>
                ))}
                {products.length === 0 ? (
                  <div className="col-span-2 rounded-md bg-white p-4 shadow-soft dark:bg-[#10231a]">
                    <p className="text-sm font-bold">No products yet</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">Add your first product from the admin dashboard.</p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Shop by category" title="Professional Pharmacy Categories">
        {categoryGroups.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categoryGroups.map((group) => (
            <div key={group.name} className="rounded-md border border-black/5 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
              <h3 className="font-bold text-purela-ink dark:text-white">{group.name}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.subcategories.map((subcategory) => (
                  <span key={subcategory} className="rounded-md bg-purela-cloud px-3 py-1.5 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                    {subcategory}
                  </span>
                ))}
              </div>
            </div>
            ))}
          </div>
        ) : (
          <div className="rounded-md bg-white p-6 text-slate-500 shadow-soft dark:bg-white/5 dark:text-slate-300">No categories yet. Add categories from the admin dashboard.</div>
        )}
      </Section>

      <Section eyebrow="Products" title="Available Medicines and Wellness Products" className="bg-purela-cloud/60 dark:bg-[#0b1a14]">
        {products.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
            <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-md bg-white p-6 text-slate-500 shadow-soft dark:bg-white/5 dark:text-slate-300">No products have been added yet.</div>
        )}
      </Section>

      <Section eyebrow="Care features" title="Everything Needed for Safe Online Pharmacy Care">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {careFeatures.map(([title, Icon, text]) => (
            <div key={title} className="rounded-md bg-purela-ink p-5 text-white">
              <Icon className="text-purela-orange" size={24} />
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-2 text-sm text-white/75">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Healthcare tips" title="Medication Guides and Health Tips" className="bg-purela-cloud/60 dark:bg-[#0b1a14]">
        <div className="grid gap-4 md:grid-cols-3">
          {healthcareTips.map((tip) => (
            <article key={tip} className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
              <h3 className="font-bold text-purela-ink dark:text-white">Pharmacist Note</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{tip}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-md bg-purela-orange p-6 text-white md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-2xl font-black">Get refill reminders and wellness offers</h2>
            <p className="mt-2 text-white/85">Join the PURELA PHARMACY newsletter for trusted care updates.</p>
          </div>
          <form className="flex flex-col gap-2 sm:flex-row">
            <input className="min-h-11 rounded-md px-4 text-purela-ink outline-none" placeholder="Email address" type="email" />
            <button className="min-h-11 rounded-md bg-purela-green px-5 font-bold text-white">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
