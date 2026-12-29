"use client";
import Link from "next/link";
import OrderTimeline from "@/components/OrderTimeline";
import { useAuth } from "@/context/AuthContext";
import { useMyOrders } from "@/lib/data";
import { inr } from "@/lib/config";

export default function Account() {
  const { user, loading } = useAuth();
  const { data, loading: ol } = useMyOrders(user?.uid);

  if (loading) return <div className="container-x py-10"><div className="skeleton h-40 rounded-xl" /></div>;
  if (!user) return <div className="container-x py-20 text-center"><p className="mb-4">Please login to see your orders.</p><Link href="/login" className="btn">Login</Link></div>;

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl">My Orders</h1>
      <p className="mb-6 text-sm text-gray-600">{user.displayName || user.phoneNumber || user.email}</p>
      {ol ? <div className="skeleton h-40 rounded-xl" /> : !data.length ? (
        <p className="text-gray-600">No orders yet. <Link href="/shop" className="underline">Start shopping</Link></p>
      ) : (
        <div className="space-y-4">
          {data.map((o) => (
            <div key={o.id} className="card p-5">
              <div className="mb-4 flex flex-wrap justify-between gap-2">
                <div><p className="font-bold text-maroon">{o.id}</p><p className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleString("en-IN")}</p></div>
                <p className="font-bold">{inr(o.total)}</p>
              </div>
              <OrderTimeline order={o} />
              <p className="mt-4 text-sm text-gray-700">{o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</p>
              {o.trackingId && <p className="mt-2 text-sm">Courier: <b>{o.courier || "-"}</b> · Tracking ID: <b>{o.trackingId}</b></p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
