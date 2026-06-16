import { Chrome, Mail, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { loginWithPassword } from "@/app/login/actions";
import { SubmitButton } from "@/components/submit-button";

export const metadata = {
  title: "Login"
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;

  return (
    <main className="grid min-h-[calc(100vh-4rem)] place-items-center bg-purela-cloud px-4 py-10 dark:bg-[#07110d]">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-md bg-white shadow-soft md:grid-cols-[0.9fr_1.1fr] dark:bg-white/5">
        <div className="bg-purela-ink p-8 text-white">
          <ShieldCheck className="text-purela-orange" size={36} />
          <h1 className="mt-6 text-3xl font-black">Welcome to PURELA PHARMACY</h1>
          <p className="mt-4 leading-7 text-white/75">Sign in securely with email, Google, phone OTP, or continue as guest during checkout.</p>
          <div className="mt-8 space-y-3 text-sm text-white/80">
            <p>Account verification</p>
            <p>Forgot password recovery</p>
            <p>Role-based dashboards</p>
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-purela-ink dark:text-white">Customer Login</h2>
          <form action={loginWithPassword} className="mt-6 space-y-4">
            <input type="hidden" name="callbackUrl" value={callbackUrl ?? "/admin"} />
            <label className="block text-sm font-semibold">
              Email address
              <input name="email" className="mt-2 w-full rounded-md border border-black/10 px-4 py-3 outline-none focus:border-purela-green dark:border-white/10 dark:bg-[#07110d]" type="email" defaultValue="priscillia@gmail.com" />
            </label>
            <label className="block text-sm font-semibold">
              Password
              <input name="password" className="mt-2 w-full rounded-md border border-black/10 px-4 py-3 outline-none focus:border-purela-green dark:border-white/10 dark:bg-[#07110d]" type="password" />
            </label>
            <SubmitButton pendingText="Logging in..." className="w-full">Login</SubmitButton>
          </form>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-black/10 font-semibold dark:border-white/10">
              <Chrome size={18} />
              Google
            </button>
            <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-black/10 font-semibold dark:border-white/10">
              <Phone size={18} />
              Phone OTP
            </button>
          </div>
          <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
            <Link className="inline-flex items-center gap-2 text-purela-green" href="/forgot-password"><Mail size={16} />Forgot password</Link>
            <Link className="font-semibold text-purela-orange" href="/checkout">Continue as Guest</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
