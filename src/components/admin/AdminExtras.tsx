"use client";
import { useState } from "react";
import { addDoc, collection, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useGallery, useMessages } from "@/lib/data";
import { ImageInput } from "./AdminProducts";

export function AdminGallery() {
  const { data } = useGallery();
  const [url, setUrl] = useState<string[]>([]);
  const [caption, setCaption] = useState("");

  const add = async () => {
    if (!db || !url[0]) return;
    await addDoc(collection(db, "gallery"), { url: url[0], caption, createdAt: Date.now() });
    setUrl([]); setCaption("");
  };

  return (
    <div className="space-y-4">
      <div className="card space-y-3 p-4">
        <h3 className="text-lg">Add photo</h3>
        <ImageInput value={url} onChange={setUrl} />
        <input className="input" placeholder="Caption" value={caption} onChange={(e) => setCaption(e.target.value)} />
        <button className="btn btn-maroon" disabled={!url[0]} onClick={add}>Add to gallery</button>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {data.map((g) => (
          <div key={g.id} className="card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={g.url} alt={g.caption} className="aspect-square w-full object-cover" />
            <div className="flex items-center justify-between p-2 text-xs"><span>{g.caption}</span>
              <button className="text-red-700" onClick={() => db && deleteDoc(doc(db, "gallery", g.id))}>Delete</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminMessages() {
  const { data } = useMessages(true);
  return (
    <div className="space-y-3">
      {data.length === 0 && <p className="text-gray-500">No messages.</p>}
      {data.map((m) => (
        <div key={m.id} className="card p-4 text-sm">
          <div className="flex justify-between"><b>{m.name}</b><span className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleString("en-IN")}</span></div>
          <a href={`tel:${m.phone}`} className="text-maroon underline">{m.phone}</a>
          <p className="mt-1">{m.message}</p>
          <button className="mt-2 text-xs text-red-700" onClick={() => db && deleteDoc(doc(db, "messages", m.id))}>Delete</button>
        </div>
      ))}
    </div>
  );
}
