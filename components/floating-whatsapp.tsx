"use client";

import { MessageCircle } from "lucide-react";

const whatsappNumber = "2347037850121";

export function FloatingWhatsApp() {
  const message = encodeURIComponent("Hello PURELA PHARMACY, I would like to chat with a pharmacist.");

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with a pharmacist on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex min-h-12 items-center gap-2 rounded-full bg-purela-green px-4 text-sm font-black text-white shadow-soft transition hover:bg-green-700"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">Chat Pharmacist</span>
    </a>
  );
}
