import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "PURELA PHARMACY | Trusted Online Pharmacy",
    template: "%s | PURELA PHARMACY"
  },
  description: "Order genuine medications, upload prescriptions, chat with licensed pharmacists, and get fast delivery from PURELA PHARMACY.",
  openGraph: {
    title: "PURELA PHARMACY",
    description: "Modern online pharmacy for genuine medications and pharmacist-backed care.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
