"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Picture } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/lib/data";
import { useQueryParam } from "@/lib/useQueryParam";
import { SITE, inr, waLink } from "@/lib/config";

export default function ProductPage() {
  const id = useQueryParam("id");
  const { data, loading } = useProducts();
  const { add } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [added, setAdded] = useState(false);

  if (id === undefined || loading) return <div className="container-x py-10"><div className="skeleton h-96 rounded-xl" /></div>;
  const p = data.find((x) => x.id === id);
  if (!p) return <div className="container-x py-16 text-center">Dhoti not found. <Link href="/shop" className="underline">Back to shop</Link></div>;

  const n = Math.max(1, qty || 1);
  const msg = `Hi ${SITE.name}, I want to order:\n*${p.name}*\nCode: ${p.id}\nQty: ${n}\nPrice: ${inr(p.price)} each\nTotal: ${inr(p.price * n)}\nLink: ${typeof window !== "undefined" ? window.location.href : ""}\n\nName:\nDelivery address:`;
  const specs: [string, string][] = [["Code", p.id], ["Fabric", p.fabric], ["Size", p.size], ["Border", p.border], ["Availability", p.stock ? "In stock" : "Out of stock"]];

  return (
    <div className="container-x py-10">
      <Link href="/shop" className="text-sm text-maroon">← Back to shop</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <div className="aspect-[4/5] overflow-hidden rounded-xl border border-line"><Picture src={p.images?.[img]} color={p.color} alt={p.name} /></div>
          {p.images?.length > 1 && (
            <div className="mt-3 flex gap-2">
              {p.images.map((u, i) => (
                <button key={u} onClick={() => setImg(i)} className={`h-16 w-16 overflow-hidden rounded border-2 ${i === img ? "border-gold" : "border-transparent"}`}>
                  <Picture src={u} color={p.color} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <span className="rounded-full bg-[#f3e6c8] px-2 py-0.5 text-xs text-[#6b4a00]">{p.category}</span>
          <h1 className="mt-2 text-3xl">{p.name}</h1>
          <p className="my-3 text-3xl font-bold text-maroon">{inr(p.price)}</p>
          <p className="text-gray-700">{p.desc}</p>
          <table className="my-5 w-full text-sm">
            <tbody>{specs.map(([k, v]) => (
              <tr key={k} className="border-b border-line"><td className="w-2/5 py-2 text-gray-500">{k}</td><td className="py-2">{v}</td></tr>
            ))}</tbody>
          </table>
          <label className="mb-4 flex items-center gap-3 text-sm">Quantity
            <input type="number" min={1} value={qty} onChange={(e) => setQty(+e.target.value)} className="input !w-24" />
          </label>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-maroon" disabled={!p.stock} onClick={() => { add(p, n); setAdded(true); }}>
              {added ? "Added ✓" : "Add to cart"}
            </button>
            <button className="btn" disabled={!p.stock} onClick={() => { add(p, n); router.push("/checkout"); }}>Buy now</button>
            <a className="btn btn-wa" href={waLink(msg)} target="_blank" rel="noopener noreferrer">Order on WhatsApp</a>
          </div>
          {!p.stock && <p className="mt-3 text-sm text-red-700">Currently out of stock. Message us on WhatsApp for availability.</p>}
        </div>
      </div>
    </div>
  );
}
