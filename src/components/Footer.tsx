import Link from "next/link";
import { SITE, waLink } from "@/lib/config";

export default function Footer() {
  return (
    <>
      <footer className="mt-12 bg-[#2b1218] py-10 text-sm text-[#d9c9b5]">
        <div className="container-x grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div><h3 className="!text-gold text-lg">{SITE.name}</h3><p className="mt-2">{SITE.tagline}</p></div>
          <div><h3 className="!text-gold text-lg">Visit us</h3><p className="mt-2">{SITE.address}<br />{SITE.hours}</p></div>
          <div><h3 className="!text-gold text-lg">Contact</h3><p className="mt-2">{SITE.phone}<br />{SITE.email}</p></div>
          <div><h3 className="!text-gold text-lg">Links</h3>
            <p className="mt-2 flex flex-col gap-1"><Link href="/shop">Shop</Link><Link href="/track">Track order</Link><Link href="/contact">Contact</Link></p></div>
        </div>
        <p className="mt-8 text-center text-xs opacity-70">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
      </footer>
      <a href={waLink("Hi, I'd like to know more about your dhotis.")} target="_blank" rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-2xl text-white shadow-lg transition hover:scale-110">
        💬
      </a>
    </>
  );
}
