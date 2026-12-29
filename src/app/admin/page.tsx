"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LoginForm from "@/components/LoginForm";
import AdminOrders from "@/components/admin/AdminOrders";
import AdminProducts from "@/components/admin/AdminProducts";
import { AdminGallery, AdminMessages } from "@/components/admin/AdminExtras";
import { useAuth } from "@/context/AuthContext";
import { useAllOrders } from "@/lib/data";

const tabs = ["Orders", "Products", "Gallery", "Messages"] as const;

function beep() {
  try {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    o.connect(ctx.destination);
    o.frequency.value = 880;
    o.start();
    o.stop(ctx.currentTime + 0.25);
  } catch { /* audio blocked */ }
}

function Panel() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Orders");
  const { data: orders, loading } = useAllOrders(true);
  const seen = useRef<Set<string> | null>(null);
  const [toast, setToast] = useState("");

  // Realtime alert for new orders (sound, banner and browser notification)
  useEffect(() => {
    if (loading) return;
    if (seen.current) {
      const fresh = orders.filter((o) => !seen.current!.has(o.id));
      if (fresh.length) {
        const msg = `New order ${fresh[0].id} from ${fresh[0].name}`;
        setToast(msg);
        beep();
        if ("Notification" in window && Notification.permission === "granted") new Notification("Thiruppugazh Textiles", { body: msg });
      }
    }
    seen.current = new Set(orders.map((o) => o.id));
  }, [orders, loading]);

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
  }, []);

  return (
    <div className="container-x py-8">
      <h1 className="mb-4 text-3xl">Admin Panel</h1>
      {toast && (
        <div className="mb-4 flex items-center justify-between rounded bg-gold p-3 font-semibold text-black">
          🔔 {toast}<button onClick={() => setToast("")}>✕</button>
        </div>
      )}
      <div className="mb-5 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`btn ${tab === t ? "btn-maroon" : "btn-outline"}`}>{t}</button>
        ))}
      </div>
      {tab === "Orders" && (loading ? <div className="skeleton h-40 rounded-xl" /> : <AdminOrders orders={orders} />)}
      {tab === "Products" && <AdminProducts />}
      {tab === "Gallery" && <AdminGallery />}
      {tab === "Messages" && <AdminMessages />}
    </div>
  );
}

export default function Admin() {
  const { user, isAdmin, loading, configured } = useAuth();
  if (!configured) return <div className="container-x py-16 text-center">Firebase is not configured yet. See the README.</div>;
  if (loading) return <div className="container-x py-10"><div className="skeleton h-40 rounded-xl" /></div>;
  if (!user)
    return <div className="container-x py-10"><h1 className="mb-6 text-center text-3xl">Admin login</h1><LoginForm /></div>;
  if (!isAdmin)
    return (
      <div className="container-x py-16 text-center">
        <p className="mb-2">This account is not an admin.</p>
        <p className="mb-4 text-xs text-gray-500">Signed in as {user.email || user.phoneNumber}</p>
        <Link href="/" className="btn">Home</Link>
      </div>
    );
  return <Panel />;
}
