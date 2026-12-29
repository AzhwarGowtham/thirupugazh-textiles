"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { SITE } from "@/lib/config";

const links = [
  ["/", "Home"], ["/shop", "Shop"], ["/gallery", "Gallery"], ["/about", "About"],
  ["/track", "Track Order"], ["/contact", "Contact"],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const { count } = useCart();
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className="sticky top-0 z-30 bg-sandal text-maroon-dark shadow">
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl         tracking-wide !text-maroon">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" width={40} height={40} className="h-10 w-10" />
                  <span>Thiruppugazh <span className="text-gold-dark">Textiles</span></span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map(([h, t]) => (
            <Link key={h} href={h}
              className={`border-b-2 py-1 text-sm ${active(h) ? "border-gold" : "border-transparent opacity-90 hover:border-gold/60"}`}>
              {t}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/cart" aria-label="Cart" className="relative text-xl">
            🛒{count > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-gold px-1.5 text-xs font-bold text-black">{count}</span>}
          </Link>
          {user ? (
            <div className="hidden items-center gap-3 text-sm md:flex">
              {isAdmin && <Link href="/admin" className="rounded bg-maroon px-2 py-1 font-semibold !text-white">Admin</Link>}
              <Link href="/account">My Orders</Link>
              <button onClick={signOut} className="opacity-80 hover:opacity-100">Logout</button>
            </div>
          ) : (
            <Link href="/login" className="hidden rounded bg-maroon px-3 py-1.5 text-sm font-semibold !text-white md:block">Login</Link>
          )}
          <button className="text-2xl md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-black/10 bg-sandal px-4 pb-4 pt-2 md:hidden" onClick={() => setOpen(false)}>
          {links.map(([h, t]) => <Link key={h} href={h} className="py-2">{t}</Link>)}
          {user ? (
            <>
              {isAdmin && <Link href="/admin" className="py-2 font-semibold text-maroon">Admin panel</Link>}
              <Link href="/account" className="py-2">My Orders</Link>
              <button onClick={signOut} className="py-2 text-left">Logout</button>
            </>
          ) : <Link href="/login" className="py-2 font-semibold text-maroon">Login</Link>}
        </nav>
      )}
    </header>
  );
}

export { SITE };
