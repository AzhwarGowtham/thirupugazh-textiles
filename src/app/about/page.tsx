import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/lib/config";

export const metadata: Metadata = { title: "About Us" };

export default function About() {
  return (
    <div className="container-x grid gap-10 py-12 md:grid-cols-2 md:items-center">
      <div>
        <h1 className="mb-4 text-4xl">About Us</h1>
        <p className="mb-3 text-gray-700">
          {SITE.name} is a dhoti business based in Vembadithalam, Salem, Tamil Nadu. We offer cotton, silk and wedding dhotis
          with traditional borders, made with care for daily wear, festivals and special occasions.
        </p>
        <p className="mb-6 text-gray-700">Our promise: honest quality, fair prices and personal service for every customer.</p>
        <div className="mb-6 grid grid-cols-3 gap-3 text-center">
          {[["Quality", "fabric"], ["Fair", "pricing"], ["Personal", "service"]].map(([a, b]) => (
            <div key={a} className="card p-3"><p className="font-serif text-lg text-maroon">{a}</p><p className="text-xs">{b}</p></div>
          ))}
        </div>
        <Link href="/contact" className="btn">Get in touch</Link>
      </div>
      <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-maroon to-gold" role="img" aria-label="Thiruppugazh Textiles" />
    </div>
  );
}
