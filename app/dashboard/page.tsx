import { Bell, Heart, MapPin, PackageCheck, RefreshCcw, Settings } from "lucide-react";
import { StatCard } from "@/components/ui";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Customer Dashboard"
};

export const dynamic = "force-dynamic";

export default async function CustomerDashboardPage() {
  const session = await auth();
  let [orders, prescriptions, wishlist] = [0, 0, 0];
  if (session?.user?.id) {
    try {
      [orders, prescriptions, wishlist] = await Promise.race([
        Promise.all([
          prisma.order.count({ where: { userId: session.user.id } }),
          prisma.prescription.count({ where: { userId: session.user.id } }),
          prisma.wishlistItem.count({ where: { userId: session.user.id } })
        ]),
        new Promise<[number, number, number]>((resolve) => setTimeout(() => resolve([0, 0, 0]), 8000))
      ]);
    } catch {
      [orders, prescriptions, wishlist] = [0, 0, 0];
    }
  }

  const dashboardItems = [
    ["Orders", PackageCheck, "Track orders, download invoices, and reorder medicines."],
    ["Prescriptions", RefreshCcw, "Manage approvals, clarification requests, and refills."],
    ["Wishlist", Heart, "Save health products and medicine reminders."],
    ["Saved Addresses", MapPin, "Manage same-day, scheduled, and nationwide delivery addresses."],
    ["Notifications", Bell, "Order updates and prescription status alerts."],
    ["Account Settings", Settings, "Verification, password, phone OTP, language, and dark mode."]
  ] as const;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Customer Dashboard</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Orders" value={String(orders)} hint="Your account total" />
        <StatCard label="Prescriptions" value={String(prescriptions)} hint="Your account total" />
        <StatCard label="Wishlist" value={String(wishlist)} hint="Saved products" />
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {dashboardItems.map(([title, Icon, text]) => (
          <section key={title} className="rounded-md bg-white p-5 shadow-soft dark:bg-white/5">
            <Icon className="text-purela-orange" size={24} />
            <h2 className="mt-4 font-bold">{title}</h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
