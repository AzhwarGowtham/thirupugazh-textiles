"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  GoogleAuthProvider, RecaptchaVerifier, onAuthStateChanged, signInWithPhoneNumber, signInWithPopup,
  signOut as fbSignOut, type ConfirmationResult, type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

type Ctx = {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  configured: boolean;
  google: () => Promise<void>;
  sendOtp: (phone10: string, containerId: string) => Promise<ConfirmationResult>;
  signOut: () => Promise<void>;
};

const AuthCtx = createContext<Ctx>(null as unknown as Ctx);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setAdmin] = useState(false);
  const [loading, setLoading] = useState(Boolean(auth));

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAdmin(false);
      const id = u?.email || u?.phoneNumber;
      if (u && id && db) {
        try { setAdmin((await getDoc(doc(db, "admins", id))).exists()); } catch { /* not admin */ }
      }
      setLoading(false);
    });
  }, []);

  const google = async () => {
    if (!auth) throw new Error("Firebase is not configured");
    await signInWithPopup(auth, new GoogleAuthProvider());
  };

  const sendOtp = async (phone10: string, containerId: string) => {
    if (!auth) throw new Error("Firebase is not configured");
    const verifier = new RecaptchaVerifier(auth, containerId, { size: "invisible" });
    try {
      return await signInWithPhoneNumber(auth, `+91${phone10}`, verifier);
    } catch (e) {
      verifier.clear();
      throw e;
    }
  };

  const signOut = async () => { if (auth) await fbSignOut(auth); };

  return (
    <AuthCtx.Provider value={{ user, isAdmin, loading, configured: Boolean(auth), google, sendOtp, signOut }}>
      {children}
    </AuthCtx.Provider>
  );
}
