"use client";
import { useState } from "react";
import { Picture } from "@/components/ProductCard";
import { useGallery } from "@/lib/data";

const tones = ["#8c2f39", "#d9a441", "#2f6b4f", "#b5651d", "#e8dcc0", "#5b2a3c"];

export default function Gallery() {
  const { data, loading } = useGallery();
  const [open, setOpen] = useState<number | null>(null);
  const cur = open !== null ? data[open] : null;

  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-3xl">Gallery</h1>
      {loading ? <div className="skeleton h-64 rounded-xl" /> : (
        <div className="columns-2 gap-3 md:columns-3">
          {data.map((g, i) => (
            <button key={g.id} onClick={() => setOpen(i)} className={`group relative mb-3 block w-full overflow-hidden rounded-lg ${i % 3 === 0 ? "h-72" : "h-52"}`}>
              <Picture src={g.url} color={tones[i % tones.length]} alt={g.caption} className="transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-black/55 px-3 py-1.5 text-left text-sm text-white">{g.caption}</span>
            </button>
          ))}
        </div>
      )}
      {cur && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setOpen(null)}>
          <div className="relative h-[75vh] w-full max-w-3xl overflow-hidden rounded-lg">
            <Picture src={cur.url} color={tones[(open ?? 0) % tones.length]} alt={cur.caption} className="!object-contain" />
            <span className="absolute inset-x-0 bottom-0 bg-black/60 p-3 text-white">{cur.caption}</span>
          </div>
        </div>
      )}
    </div>
  );
}
