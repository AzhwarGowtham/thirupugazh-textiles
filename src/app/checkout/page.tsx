"use client";
import Link from "next/link";
import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import LoginForm from "@/components/LoginForm";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { db } from "@/lib/firebase";
import { notifyNewOrder } from "@/lib/notify";
import { SITE, inr, waLink } from "@/lib/config";
import type { Order } from "@/lib/types";

const newOrderId = () => {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return "TT-" + Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => a[b % a.length]).join("");
};

export default function Checkout() {
  const { user, loading } = useAuth();
  const { items, total, clear } = useCart();
  const [edits, setEdits] = useState<Partial<Record<"name" | "phone" | "email" | "address" | "pincode" | "note", string>>>({});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [placed, setPlaced] = useState<Order | null>(null);

  // Fields default from the login profile until the customer edits them
  const f = {
    name: edits.name ?? user?.displayName ?? "",
    email: edits.email ?? user?.email ?? "",
    phone: edits.phone ?? (user?.phoneNumber || "").replace("+91", ""),
    address: edits.address ?? "",
    pincode: edits.pincode ?? "",
    note: edits.note ?? "",
  };

  if (placed)
    return (
      <div className="container-x py-16 text-center">
        <div className="text-5xl">✅</div>
        <h1 className="mt-3 text-3xl">Order placed!</h1>
        <p className="mt-2">Your order ID is <b className="text-maroon">{placed.id}</b></p>
        <p className="text-sm text-gray-600">We will confirm it shortly. You can track it any time.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href={`/track?id=${placed.id}`} className="btn btn-maroon">Track order</Link>
          <a className="btn btn-wa" target="_blank" rel="noopener noreferrer"
            href={waLink(`Hi ${SITE.name}, I placed order ${placed.id} (${inr(placed.total)}). Please confirm.`)}>Confirm on WhatsApp</a>
        </div>
      </div>
    );

  if (!items.length)
    return <div className="container-x py-20 text-center"><p className="mb-4">Your cart is empty.</p><Link href="/shop" className="btn">Browse dhotis</Link></div>;

  if (loading) return <div className="container-x py-10"><div className="skeleton h-64 rounded-xl" /></div>;
  if (!user)
    return (
      <div className="container-x py-10">
        <h1 className="mb-2 text-center text-3xl">Login to place your order</h1>
        <p className="mb-6 text-center text-sm text-gray-600">So you can track it and see your order history.</p>
        <LoginForm />
      </div>
    );

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setEdits({ ...edits, [k]: e.target.value });
  const digits = (k: "phone" | "pincode") => (e: React.ChangeEvent<HTMLInputElement>) => setEdits({ ...edits, [k]: e.target.value.replace(/\D/g, "") });
  const valid = f.name.trim() && /^\d{10}$/.test(f.phone) && f.address.trim().length > 8 && /^\d{6}$/.test(f.pincode);

  const place = async () => {
    if (!db) return;
    setBusy(true); setErr("");
    const now = Date.now();
    const order: Order = {
      id: newOrderId(), uid: user.uid, name: f.name.trim(), phone: f.phone, address: f.address.trim(), pincode: f.pincode,
      items, total, status: "Placed", history: [{ status: "Placed", at: now }], createdAt: now,
      ...(f.email.trim() ? { email: f.email.trim() } : {}), ...(f.note.trim() ? { note: f.note.trim() } : {}),
    };
    try {
      const { id, ...data } = order;
      await setDoc(doc(db, "orders", id), data);
      notifyNewOrder(order);
      clear();
      setPlaced(order);
    } catch {
      setErr("Could not place the order. Please try again or order on WhatsApp.");
    }
    setBusy(false);
  };

  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-3xl">Checkout</h1>
      <div className="grid gap-6 md:grid-cols-[1fr_320px]">
        <div className="card space-y-3 p-5">
          <input className="input" placeholder="Full name" value={f.name} onChange={set("name")} />
          <input className="input" placeholder="Mobile number (10 digits)" inputMode="numeric" maxLength={10} value={f.phone}
            onChange={digits("phone")} />
          <input className="input" type="email" placeholder="Email (for order updates, optional)" value={f.email} onChange={set("email")} />
          <textarea className="input" rows={3} placeholder="Full delivery address" value={f.address} onChange={set("address")} />
          <input className="input" placeholder="Pincode" inputMode="numeric" maxLength={6} value={f.pincode}
            onChange={digits("pincode")} />
          <textarea className="input" rows={2} placeholder="Note (optional)" value={f.note} onChange={set("note")} />
        </div>
        <div className="card h-fit space-y-3 p-5">
          <h3 className="text-lg">Summary</h3>
          {items.map((i) => <div key={i.id} className="flex justify-between text-sm"><span>{i.name} × {i.qty}</span><span>{inr(i.price * i.qty)}</span></div>)}
          <hr className="border-line" />
          <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{inr(total)}</span></div>
          <p className="text-xs text-gray-500">Payment is arranged with the seller after confirmation (UPI / bank transfer / COD).</p>
          {err && <p className="text-sm text-red-700">{err}</p>}
          <button className="btn w-full" disabled={!valid || busy} onClick={place}>{busy ? "Placing..." : "Place order"}</button>
        </div>
      </div>
    </div>
  );
}
