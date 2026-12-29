"use client";
import { useState } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { notifyMessage } from "@/lib/notify";
import { SITE, waLink } from "@/lib/config";

export default function Contact() {
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return window.open(waLink(`Hi ${SITE.name},\nName: ${f.name}\nPhone: ${f.phone}\n${f.message}`), "_blank");
    setState("busy");
    try {
      await addDoc(collection(db, "messages"), { ...f, createdAt: Date.now() });
      notifyMessage(f.name, f.phone, f.message);
      setState("sent");
      setF({ name: "", phone: "", message: "" });
    } catch { setState("error"); }
  };

  return (
    <div className="container-x grid gap-8 py-10 md:grid-cols-2">
      <div>
        <h1 className="mb-4 text-3xl">Contact Us</h1>
        <form onSubmit={submit} className="space-y-3">
          <input className="input" placeholder="Your name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input className="input" type="tel" placeholder="Phone number" required value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          <textarea className="input" rows={4} placeholder="Your message" required value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          <button className="btn btn-maroon w-full" disabled={state === "busy"}>{state === "busy" ? "Sending..." : "Send message"}</button>
          {state === "sent" && <p className="text-sm text-green-700">Thank you! We will contact you shortly.</p>}
          {state === "error" && <p className="text-sm text-red-700">Could not send. Please try WhatsApp.</p>}
        </form>
        <a className="btn btn-wa mt-4" target="_blank" rel="noopener noreferrer" href={waLink("Hi, I have an enquiry.")}>Chat on WhatsApp</a>
        <p className="mt-4 text-sm">📍 {SITE.address}<br />📞 {SITE.phone}<br />✉️ {SITE.email}<br />🕘 {SITE.hours}</p>
      </div>
      <iframe title="Map" loading="lazy" className="h-80 w-full rounded-xl border-0 md:h-full md:min-h-96"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`} />
    </div>
  );
}
