import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition",
        variant === "primary" && "bg-purela-orange text-white shadow-soft hover:bg-orange-600",
        variant === "secondary" && "border border-purela-green/20 bg-white text-purela-green hover:bg-purela-mint",
        variant === "ghost" && "text-purela-ink hover:bg-purela-cloud dark:text-white dark:hover:bg-white/10",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function Section({
  eyebrow,
  title,
  children,
  className
}: {
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8", className)}>
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {eyebrow ? <p className="text-sm font-bold uppercase tracking-wide text-purela-green">{eyebrow}</p> : null}
          <h2 className="mt-1 text-2xl font-bold text-purela-ink dark:text-white sm:text-3xl">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-md border border-black/5 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
      <p className="text-sm text-slate-500 dark:text-slate-300">{label}</p>
      <p className="mt-2 text-2xl font-bold text-purela-ink dark:text-white">{value}</p>
      <p className="mt-1 text-sm text-purela-green">{hint}</p>
    </div>
  );
}
