"use client";
import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { notifyStatus } from "@/lib/notify";
import { ORDER_STATUSES, SITE, inr, waLink } from "@/lib/config";
import type { Order, OrderStatus } from "@/lib/types";

const color: Record<string, string> = {
  Placed: "bg-blue-100 text-blue-800", Confirmed: "bg-indigo-100 text-indigo-800", Packed: "bg-amber-100 text-amber-800",
  Shipped: "bg-purple-100 text-purple-800", Delivered: "bg-green-100 text-green-800", Cancelled: "bg-red-100 text-red-800",
};

function OrderRow({ o }: { o: Order }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<OrderStatus>(o.status);
  const [courier, setCourier] = useState(o.courier || "");
  const [trackingId, setTrackingId] = useState(o.trackingId || "");
  const [busy, setBusy] = useState(false);

  const save = async () => {
    if (!db) return;
    setBusy(true);
    const history = status !== o.status ? [...(o.history || []), { status, at: Date.now() }] : o.history || [];
    await updateDoc(doc(db, "orders", o.id), { status, courier, trackingId, history });
    if (status !== o.status) notifyStatus({ ...o, status, courier, trackingId });
    setBusy(false);
  };

  const wa = waLink(
    `Hi ${o.name}, your order ${o.id} from ${SITE.name} is now: ${status}.${trackingId ? ` Courier: ${courier}, Tracking ID: ${trackingId}.` : ""}`,
    "91" + o.phone.slice(-10),
  );

  return (
    <div className="card p-4">
      <button className="flex w-full flex-wrap items-center justify-between gap-2 text-left" onClick={() => setOpen(!open)}>
        <div><b className="text-maroon">{o.id}</b> <span className="text-sm">· {o.name}</span>
          <p className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleString("en-IN")}</p></div>
        <div className="flex items-center gap-3"><b>{inr(o.total)}</b>
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${color[o.status]}`}>{o.status}</span></div>
      </button>
      {open && (
        <div className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
          <p>📞 <a href={`tel:${o.phone}`} className="underline">{o.phone}</a>{o.email && <> · ✉️ {o.email}</>}</p>
          <p>📍 {o.address} - {o.pincode}</p>
          {o.note && <p>📝 {o.note}</p>}
          <ul className="list-inside list-disc">{o.items.map((i) => <li key={i.id}>{i.name} × {i.qty} = {inr(i.price * i.qty)}</li>)}</ul>
          <div className="grid gap-2 sm:grid-cols-3">
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)}>
              {[...ORDER_STATUSES, "Cancelled"].map((s) => <option key={s}>{s}</option>)}
            </select>
            <input className="input" placeholder="Courier name" value={courier} onChange={(e) => setCourier(e.target.value)} />
            <input className="input" placeholder="Tracking ID" value={trackingId} onChange={(e) => setTrackingId(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-maroon" disabled={busy} onClick={save}>{busy ? "Saving..." : "Save & notify by email"}</button>
            <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer">Notify on WhatsApp</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminOrders({ orders }: { orders: Order[] }) {
  const [filter, setFilter] = useState("All");
  const list = orders.filter((o) => filter === "All" || o.status === filter);
  const revenue = orders.filter((o) => o.status !== "Cancelled").reduce((n, o) => n + o.total, 0);
  return (
    <div>
      <div className="mb-4 grid grid-cols-3 gap-3 text-center">
        <div className="card p-3"><p className="text-2xl font-bold text-maroon">{orders.length}</p><p className="text-xs">Orders</p></div>
        <div className="card p-3"><p className="text-2xl font-bold text-maroon">{orders.filter((o) => o.status === "Placed").length}</p><p className="text-xs">New</p></div>
        <div className="card p-3"><p className="text-2xl font-bold text-maroon">{inr(revenue)}</p><p className="text-xs">Total value</p></div>
      </div>
      <select className="input mb-4 !w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
        {["All", ...ORDER_STATUSES, "Cancelled"].map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="space-y-3">{list.length ? list.map((o) => <OrderRow key={o.id} o={o} />) : <p className="text-gray-500">No orders.</p>}</div>
    </div>
  );
}
