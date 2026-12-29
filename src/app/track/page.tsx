"use client";
import { useState } from "react";
import { useQueryParam } from "@/lib/useQueryParam";
import OrderTimeline from "@/components/OrderTimeline";
import { useOrder } from "@/lib/data";
import { inr } from "@/lib/config";

export default function Track() {
  const urlId = useQueryParam("id");
  const [typed, setOid] = useState<string | null>(null);
  const oid = typed ?? urlId ?? "";
  const [phone, setPhone] = useState("");
  const [query, setQuery] = useState<string | undefined>();
  const { order, loading } = useOrder(query);

  const verified = order && order.phone.slice(-10) === phone.slice(-10);

  return (
    <div className="container-x max-w-2xl py-10">
      <h1 className="mb-2 text-3xl">Track Your Order</h1>
      <p className="mb-6 text-sm text-gray-600">Enter your order ID and the mobile number used for the order. Status updates appear live.</p>
      <form className="card space-y-3 p-5" onSubmit={(e) => { e.preventDefault(); setQuery(oid.trim().toUpperCase()); }}>
        <input className="input" placeholder="Order ID (e.g. TT-ABC123)" value={oid} onChange={(e) => setOid(e.target.value)} required />
        <input className="input" inputMode="numeric" placeholder="Mobile number" maxLength={10} value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} required />
        <button className="btn btn-maroon w-full" disabled={phone.length !== 10}>Track</button>
      </form>

      {query && (
        <div className="mt-6">
          {loading ? <div className="skeleton h-40 rounded-xl" /> : !order || !verified ? (
            <p className="rounded bg-red-50 p-4 text-center text-red-800">No order found for these details. Please check and try again.</p>
          ) : (
            <div className="card space-y-4 p-5">
              <div className="flex justify-between"><b className="text-maroon">{order.id}</b><b>{inr(order.total)}</b></div>
              <OrderTimeline order={order} />
              <p className="text-sm">{order.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</p>
              {order.trackingId && <p className="rounded bg-[#f3e6c8] p-3 text-sm">Courier: <b>{order.courier || "-"}</b><br />Tracking ID: <b>{order.trackingId}</b></p>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
