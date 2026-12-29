import Link from "next/link";
import { inr } from "@/lib/config";
import type { Product } from "@/lib/types";

export function Picture({ src, color, alt, className = "" }: { src?: string; color: string; alt: string; className?: string }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  ) : (
    <div className={`relative h-full w-full ${className}`} style={{ background: color }} role="img" aria-label={alt}>
      <div className="absolute inset-x-0 bottom-[22%] h-[12%] bg-gold/60" />
    </div>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product?id=${encodeURIComponent(p.id)}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/5] overflow-hidden">
        <Picture src={p.images?.[0]} color={p.color} alt={p.name} className="transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-3">
        <span className={`rounded-full px-2 py-0.5 text-xs ${p.stock ? "bg-[#f3e6c8] text-[#6b4a00]" : "bg-red-100 text-red-800"}`}>
          {p.stock ? p.category : "Out of stock"}
        </span>
        <h3 className="mt-2 line-clamp-2 !font-sans text-sm font-semibold !text-[#2b2323]">{p.name}</h3>
        <p className="mt-1 font-bold text-maroon">{inr(p.price)}</p>
      </div>
    </Link>
  );
}

export function GridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton aspect-[4/5] rounded-xl" />)}
    </div>
  );
}
