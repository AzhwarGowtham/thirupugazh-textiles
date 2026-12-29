"use client";
import { useState } from "react";
import type { ConfirmationResult } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";

export default function LoginForm({ onDone }: { onDone?: () => void }) {
  const { sendOtp, google, configured } = useAuth();
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [conf, setConf] = useState<ConfirmationResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  if (!configured) return <p className="card p-4 text-sm">Login needs Firebase to be configured. See the README setup steps.</p>;

  const run = async (fn: () => Promise<void>) => {
    setBusy(true); setErr("");
    try { await fn(); } catch (e) { setErr((e as Error).message.replace("Firebase: ", "")); }
    setBusy(false);
  };

  return (
    <div className="card mx-auto max-w-md space-y-4 p-6">
      {!conf ? (
        <>
          <label className="block text-sm font-medium">Mobile number
            <div className="mt-1 flex gap-2"><span className="input !w-16 text-center">+91</span>
              <input className="input" inputMode="numeric" maxLength={10} placeholder="10-digit number" value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} /></div>
          </label>
          <button className="btn btn-maroon w-full" disabled={busy || phone.length !== 10}
            onClick={() => run(async () => setConf(await sendOtp(phone, "recaptcha-box")))}>
            {busy ? "Sending..." : "Send OTP"}
          </button>
        </>
      ) : (
        <>
          <label className="block text-sm font-medium">Enter the 6-digit OTP sent to +91 {phone}
            <input className="input mt-1 text-center text-xl tracking-widest" inputMode="numeric" maxLength={6} value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))} />
          </label>
          <button className="btn btn-maroon w-full" disabled={busy || otp.length !== 6}
            onClick={() => run(async () => { await conf.confirm(otp); onDone?.(); })}>
            {busy ? "Verifying..." : "Verify & login"}
          </button>
          <button className="w-full text-sm underline" onClick={() => { setConf(null); setOtp(""); }}>Change number</button>
        </>
      )}
      <div className="flex items-center gap-3 text-xs text-gray-400"><hr className="flex-1" />or<hr className="flex-1" /></div>
      <button className="btn btn-outline w-full" disabled={busy} onClick={() => run(async () => { await google(); onDone?.(); })}>
        Continue with Google
      </button>
      {err && <p className="text-sm text-red-700">{err}</p>}
      <div id="recaptcha-box" />
    </div>
  );
}
