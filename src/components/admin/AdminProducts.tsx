"use client";
import { useState } from "react";
import { deleteDoc, doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { uploadImage, uploadsEnabled } from "@/lib/upload";
import { CATEGORIES, inr } from "@/lib/config";
import { SEED_PRODUCTS } from "@/lib/seed";
import { useProducts } from "@/lib/data";
import type { Product } from "@/lib/types";

const blank = (n: number): Product => ({
  id: `TT-${String(n).padStart(3, "0")}`, name: "", category: CATEGORIES[0], price: 0, size: "", fabric: "", border: "",
  desc: "", color: "#e8dcc0", images: [], stock: true, featured: false,
});

export function ImageInput({ value, onChange, multiple }: { value: string[]; onChange: (v: string[]) => void; multiple?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const pick = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true); setErr("");
    try {
      const urls = await Promise.all(Array.from(files).map(uploadImage));
      onChange(multiple ? [...value, ...urls] : urls);
    } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {value.map((u) => (
          <div key={u} className="relative h-20 w-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt="" className="h-full w-full rounded object-cover" />
            <button type="button" className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-red-600 text-xs text-white" onClick={() => onChange(value.filter((x) => x !== u))}>×</button>
          </div>
        ))}
      </div>
      {uploadsEnabled
        ? <input type="file" accept="image/*" multiple={multiple} disabled={busy} className="mt-2 text-sm" onChange={(e) => pick(e.target.files)} />
        : <p className="mt-1 text-xs text-amber-700">Image upload needs Cloudinary setup (see README). You can paste an image URL below.</p>}
      <input className="input mt-2" placeholder="Or paste image URL and press Enter" onKeyDown={(e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        const v = e.currentTarget.value.trim();
        if (v) { onChange(multiple ? [...value, v] : [v]); e.currentTarget.value = ""; }
      }} />
      {busy && <p className="text-xs">Uploading...</p>}{err && <p className="text-xs text-red-700">{err}</p>}
    </div>
  );
}

export default function AdminProducts() {
  const { data } = useProducts();
  const [edit, setEdit] = useState<Product | null>(null);
  const [busy, setBusy] = useState(false);

  const nextNo = data.reduce((m, p) => Math.max(m, parseInt(p.id.replace(/\D/g, "")) || 0), 0) + 1;

  const save = async () => {
    if (!db || !edit) return;
    setBusy(true);
    const { id, ...rest } = edit;
    await setDoc(doc(db, "products", id), { ...rest, price: Number(edit.price), createdAt: edit.createdAt || Date.now() });
    setBusy(false); setEdit(null);
  };

  const seed = async () => {
    if (!db) return;
    await Promise.all(SEED_PRODUCTS.map((p, i) => setDoc(doc(db!, "products", p.id), { ...p, createdAt: Date.now() - i })));
  };

  if (edit) {
    const set = <K extends keyof Product>(k: K, v: Product[K]) => setEdit({ ...edit, [k]: v });
    return (
      <div className="card space-y-3 p-5">
        <h3 className="text-xl">{data.some((p) => p.id === edit.id) ? "Edit" : "Add"} dhoti ({edit.id})</h3>
        <input className="input" placeholder="Name" value={edit.name} onChange={(e) => set("name", e.target.value)} />
        <div className="grid gap-3 sm:grid-cols-2">
          <select className="input" value={edit.category} onChange={(e) => set("category", e.target.value)}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          <input className="input" type="number" placeholder="Price (₹)" value={edit.price || ""} onChange={(e) => set("price", +e.target.value)} />
          <input className="input" placeholder="Fabric" value={edit.fabric} onChange={(e) => set("fabric", e.target.value)} />
          <input className="input" placeholder="Size / length" value={edit.size} onChange={(e) => set("size", e.target.value)} />
          <input className="input" placeholder="Border details" value={edit.border} onChange={(e) => set("border", e.target.value)} />
          <label className="flex items-center gap-2 text-sm">Placeholder colour <input type="color" value={edit.color} onChange={(e) => set("color", e.target.value)} /></label>
        </div>
        <textarea className="input" rows={3} placeholder="Description" value={edit.desc} onChange={(e) => set("desc", e.target.value)} />
        <ImageInput multiple value={edit.images} onChange={(v) => set("images", v)} />
        <div className="flex gap-5 text-sm">
          <label><input type="checkbox" checked={edit.stock} onChange={(e) => set("stock", e.target.checked)} /> In stock</label>
          <label><input type="checkbox" checked={!!edit.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured on home</label>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-maroon" disabled={busy || !edit.name || !edit.price} onClick={save}>{busy ? "Saving..." : "Save"}</button>
          <button className="btn btn-outline" onClick={() => setEdit(null)}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        <button className="btn btn-maroon" onClick={() => setEdit(blank(nextNo))}>+ Add dhoti</button>
        {data.length === 0 && <button className="btn btn-outline" onClick={seed}>Load sample dhotis</button>}
      </div>
      <div className="space-y-2">
        {data.map((p) => (
          <div key={p.id} className="card flex flex-wrap items-center justify-between gap-2 p-3">
            <div><b>{p.name}</b><p className="text-xs text-gray-500">{p.id} · {p.category} · {inr(p.price)}</p></div>
            <div className="flex items-center gap-2 text-sm">
              <button className={`rounded-full px-2 py-1 text-xs ${p.stock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                onClick={() => db && updateDoc(doc(db, "products", p.id), { stock: !p.stock })}>{p.stock ? "In stock" : "Out of stock"}</button>
              <button className="underline" onClick={() => setEdit(p)}>Edit</button>
              <button className="text-red-700 underline" onClick={() => db && confirm(`Delete ${p.name}?`) && deleteDoc(doc(db, "products", p.id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
