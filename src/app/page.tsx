"use client";
import Link from "next/link";
import ProductCard, { GridSkeleton } from "@/components/ProductCard";
import { useProducts } from "@/lib/data";
import { CATEGORIES, SITE } from "@/lib/config";

export default function Home() {
  const { data, loading } = useProducts();
  const featured = (data.filter((p) => p.featured).length ? data.filter((p) => p.featured) : data).slice(0, 4);

  return (
    <>
      <section className="bg-gradient-to-br from-maroon to-maroon-dark px-4 py-20 text-center text-white md:py-28">
        <div className="fade-up mx-auto max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[.3em] text-gold">Vembadithalam, Salem</p>
          <h1 className="!text-white text-4xl md:text-6xl">{SITE.name}</h1>
          <p className="mx-auto mt-4 max-w-lg text-[#f0dfc0]">
            Authentic cotton, silk and wedding dhotis, woven with tradition. Order online or directly on WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn">Shop Dhotis</Link>
            <Link href="/track" className="btn btn-outline !border-gold !text-gold">Track Order</Link>
          </div>
        </div>
      </section>

      <section className="container-x py-12">
        <h2 className="mb-6 text-center text-3xl">Shop by category</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {CATEGORIES.map((c) => (
            <Link key={c} href={`/shop?cat=${encodeURIComponent(c)}`}
              className="card py-6 text-center font-semibold text-maroon transition hover:border-gold hover:shadow">{c}</Link>
          ))}
        </div>
      </section>

      <section className="container-x pb-6">
        <h2 className="mb-6 text-center text-3xl">Featured dhotis</h2>
        {loading ? <GridSkeleton /> : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{featured.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        )}
        <div className="mt-8 text-center"><Link href="/shop" className="btn btn-maroon">View all</Link></div>
      </section>

      <section className="container-x py-10">
        <div className="grid gap-4 text-center sm:grid-cols-2 md:grid-cols-4">
          {[["🧵", "Quality fabric"], ["🪔", "Traditional borders"], ["💬", "Order on WhatsApp"], ["🚚", "Delivery across India"]].map(([i, t]) => (
            <div key={t} className="card p-6"><div className="text-3xl">{i}</div><p className="mt-2 font-semibold text-maroon">{t}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
