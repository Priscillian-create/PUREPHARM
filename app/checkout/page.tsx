import { MessageCircle, ShieldCheck } from "lucide-react";
import { WhatsAppCheckout } from "@/components/whatsapp-checkout";

export const metadata = {
  title: "Checkout"
};

export default function CheckoutPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-black">Checkout</h1>
      <div className="mt-5 flex gap-3 rounded-md border border-purela-orange/25 bg-orange-50 p-4 text-sm text-purela-ink dark:border-purela-orange/40 dark:bg-white/5 dark:text-white">
        <ShieldCheck className="mt-0.5 shrink-0 text-purela-orange" size={20} />
        <p>
          Online card payment is not active yet. For now, all final checkout and payment confirmation is completed securely through PURELA PHARMACY on WhatsApp.
        </p>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <form className="rounded-md bg-white p-6 shadow-soft dark:bg-white/5">
          <div className="grid gap-4 sm:grid-cols-2">
            {["Full name", "Email", "Phone", "City", "State", "Delivery address"].map((field) => (
              <label key={field} className="block text-sm font-semibold">
                {field}
                <input className="mt-2 w-full rounded-md border border-black/10 px-4 py-3 outline-none focus:border-purela-green dark:border-white/10 dark:bg-[#07110d]" />
              </label>
            ))}
          </div>
          <div className="mt-6 rounded-md border border-purela-green/25 bg-purela-mint p-4 dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center gap-2 font-bold text-purela-green">
              <MessageCircle size={20} />
              WhatsApp Payment Confirmation
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Submit your details here, then continue to WhatsApp to confirm your order with the pharmacy team.
            </p>
          </div>
          <WhatsAppCheckout />
        </form>
        <aside className="h-fit rounded-md bg-purela-cloud p-5 dark:bg-white/5">
          <h2 className="font-bold">Current Checkout Process</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <li>Customer sends order details through WhatsApp.</li>
            <li>Pharmacy confirms medicine availability.</li>
            <li>Delivery fee and payment instructions are shared privately.</li>
            <li>Order is processed after confirmation.</li>
          </ul>
        </aside>
      </div>
    </main>
  );
}
