"use client";
import Link from "next/link";
import { Picture } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { inr } from "@/lib/config";

export default function Cart() {
  const { items, total, setQty, remove } = useCart();
  if (!items.length)
    return <div className="container-x py-20 text-center"><p className="mb-4 text-lg">Your cart is empty.</p><Link href="/shop" className="btn">Browse dhotis</Link></div>;
  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-3xl">Your Cart</h1>
      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {items.map((i) => (
            <div key={i.id} className="card flex gap-4 p-3">
              <div className="h-24 w-20 shrink-0 overflow-hidden rounded"><Picture src={i.image} color={i.color} alt={i.name} /></div>
              <div className="flex-1">
                <p className="font-semibold">{i.name}</p>
                <p className="text-maroon">{inr(i.price)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <input type="number" min={1} value={i.qty} onChange={(e) => setQty(i.id, +e.target.value)} className="input !w-20 !py-1" />
                  <button onClick={() => remove(i.id)} className="text-sm text-red-700 underline">Remove</button>
                </div>
              </div>
              <p className="font-bold">{inr(i.price * i.qty)}</p>
            </div>
          ))}
        </div>
        <div className="card h-fit space-y-3 p-5">
          <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{inr(total)}</span></div>
          <p className="text-xs text-gray-500">Delivery charges, if any, will be confirmed by the seller.</p>
          <Link href="/checkout" className="btn w-full">Checkout</Link>
        </div>
      </div>
    </div>
  );
}
