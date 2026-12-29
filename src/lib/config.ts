export const SITE = {
  name: "Thiruppugazh Textiles",
  short: "Thiruppugazh",
  tagline: "Authentic dhotis, woven with tradition",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "919999999999",
  phone: process.env.NEXT_PUBLIC_PHONE || "+91 99999 99999",
  email: process.env.NEXT_PUBLIC_EMAIL || "info@example.com",
  address: "Vembadithalam, Salem, Tamil Nadu - 637504",
  mapQuery: "Vembadithalam, Salem, Tamil Nadu 637504",
  hours: "Mon - Sat: 9:00 AM - 8:00 PM",
};

export const ORDER_STATUSES = ["Placed", "Confirmed", "Packed", "Shipped", "Delivered"] as const;
export const CATEGORIES = ["Cotton", "Silk", "Wedding", "Daily wear", "Zari border"];

export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

export const inr = (n: number) => "₹" + Number(n).toLocaleString("en-IN");

export const waLink = (text: string, number = SITE.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
