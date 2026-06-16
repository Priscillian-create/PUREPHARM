"use client";

import { Loader2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";

export function SubmitButton({
  children,
  pendingText,
  className,
  variant = "primary"
}: {
  children: React.ReactNode;
  pendingText: string;
  className?: string;
  variant?: "primary" | "green" | "danger";
}) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 font-bold text-white disabled:cursor-not-allowed disabled:opacity-70",
        variant === "primary" && "bg-purela-orange",
        variant === "green" && "bg-purela-green",
        variant === "danger" && "bg-red-600",
        className
      )}
    >
      {pending ? <Loader2 className="animate-spin" size={18} /> : null}
      {pending ? pendingText : children}
    </button>
  );
}
