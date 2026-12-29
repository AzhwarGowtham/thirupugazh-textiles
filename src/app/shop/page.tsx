"use client";
import { useMemo, useState } from "react";
import { useQueryParam } from "@/lib/useQueryParam";
import ProductCard, { GridSkeleton } from "@/components/ProductCard";
import { useProducts } from "@/lib/data";
import { CATEGORIES } from "@/lib/config";

export default function Shop() {
  const { data, loading } = useProducts();
  const [q, setQ] = useState("");
  const urlCat = useQueryParam("cat");
  const [picked, setCat] = useState<string | null>(null);
  const cat = picked ?? urlCat ?? "";
  const [sort, setSort] = useState("");

  const list = useMemo(() => {
    const l = data.filter((p) => (!cat || p.category === cat) && `${p.name} ${p.fabric} ${p.category}`.toLowerCase().includes(q.toLowerCase()));
    if (sort === "lo") l.sort((a, b) => a.price - b.price);
    if (sort === "hi") l.sort((a, b) => b.price - a.price);
    return l;
  }, [data, q, cat, sort]);

  return (
    <div className="container-x py-10">
      <h1 className="mb-6 text-3xl">Our Dhotis</h1>
      <div className="mb-6 flex flex-wrap gap-3">
        <input className="input min-w-48 flex-1" placeholder="Search dhotis..." value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="input !w-auto" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="input !w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option>
        </select>
      </div>
      {loading ? <GridSkeleton /> : list.length ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      ) : <p className="py-10 text-center text-gray-500">No dhotis found.</p>}
    </div>
  );
}
