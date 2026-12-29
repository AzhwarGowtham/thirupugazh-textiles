"use client";
import { useEffect, useState } from "react";
import {
  collection, doc, onSnapshot, orderBy, query, where, type DocumentData, type Query,
} from "firebase/firestore";
import { db } from "./firebase";
import { isFirebaseConfigured } from "./config";
import { SEED_GALLERY, SEED_PRODUCTS } from "./seed";
import type { GalleryItem, Message, Order, Product } from "./types";

type State<T> = { data: T; loading: boolean };

function useLive<T extends { id: string }>(q: Query<DocumentData> | null, fallback: T[] = []): State<T[]> {
  const [s, set] = useState<State<T[]>>({ data: q ? [] : fallback, loading: Boolean(q) });
  useEffect(() => {
    if (!q) return;
    return onSnapshot(
      q,
      (snap) => set({ data: snap.docs.map((d) => ({ id: d.id, ...d.data() }) as unknown as T), loading: false }),
      () => set({ data: [], loading: false }),
    );
    // query objects are recreated each render; callers memoise by key via the keyed hooks below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q ? "q" : "none"]);
  return s;
}

export function useProducts() {
  const [q] = useState(() => (db ? query(collection(db, "products"), orderBy("createdAt", "desc")) : null));
  return useLive<Product>(q, SEED_PRODUCTS);
}

export function useGallery() {
  const [q] = useState(() => (db ? query(collection(db, "gallery"), orderBy("createdAt", "desc")) : null));
  return useLive<GalleryItem>(q, SEED_GALLERY);
}

export function useAllOrders(enabled: boolean) {
  const [q] = useState(() => (db && enabled ? query(collection(db, "orders"), orderBy("createdAt", "desc")) : null));
  return useLive<Order>(q);
}

export function useMyOrders(uid?: string) {
  const [s, set] = useState<{ uid?: string; data: Order[] } | null>(null);
  useEffect(() => {
    if (!db || !uid) return;
    const q = query(collection(db, "orders"), where("uid", "==", uid));
    return onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as unknown as Order);
      set({ uid, data: list.sort((a, b) => b.createdAt - a.createdAt) });
    }, () => set({ uid, data: [] }));
  }, [uid]);
  if (!db || !uid) return { data: [] as Order[], loading: false };
  return s?.uid === uid ? { data: s.data, loading: false } : { data: [] as Order[], loading: true };
}

export function useMessages(enabled: boolean) {
  const [q] = useState(() => (db && enabled ? query(collection(db, "messages"), orderBy("createdAt", "desc")) : null));
  return useLive<Message>(q);
}

export function useOrder(id?: string) {
  const [s, set] = useState<{ id: string; order: Order | null } | null>(null);
  useEffect(() => {
    if (!db || !id) return;
    return onSnapshot(doc(db, "orders", id), (d) =>
      set({ id, order: d.exists() ? ({ id: d.id, ...d.data() } as Order) : null }),
      () => set({ id, order: null }));
  }, [id]);
  if (!db || !id) return { order: null as Order | null, loading: false };
  return s?.id === id ? { order: s.order, loading: false } : { order: null as Order | null, loading: true };
}

export { isFirebaseConfigured };
