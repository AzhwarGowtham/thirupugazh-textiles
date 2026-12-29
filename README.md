# Thiruppugazh Textiles website

Next.js 16 + TypeScript + Tailwind CSS, with Firebase (realtime Firestore database, phone OTP / Google login) on the free Spark plan.
Static export, so it hosts free on Cloudflare Pages, Netlify or Firebase Hosting.

## Features
Home, Shop (search, filter, sort), product details, cart, checkout, WhatsApp ordering, mobile OTP + Google login,
order history, live order tracking, gallery, about, contact, and an admin panel (orders, products, gallery, messages).
Without Firebase configured the site still runs in demo mode with sample dhotis.

## Run locally
```
npm install
copy .env.example .env.local   # then fill in values (below)
npm run dev
```

## One-time setup (all free)
1. **Firebase** (console.firebase.google.com, Google login): create a project, then
   - Add a Web app and copy its config values into `.env.local`.
   - Build > Authentication > enable **Phone** and **Google**. Add your site domain under Settings > Authorized domains.
   - Build > Firestore Database > create in production mode, then paste `firestore.rules` into the Rules tab and publish.
   - **Make the owner an admin:** in Firestore create collection `admins`, with a document whose ID is the owner's
     Google email (or phone like `+919876543210`). Fields can be anything, e.g. `role: "owner"`.
   - Phone OTP on the free plan has a small daily SMS quota. Add test numbers in Authentication > Phone for testing.
2. **Cloudinary** (free, image upload): create an account, Settings > Upload > add an **unsigned** upload preset.
   Put the cloud name and preset name in `.env.local`.
3. **EmailJS** (free, emails): connect an email service, create ONE template using the variables
   `{{to_email}}` (set as the "To email" field), `{{subject}}` and `{{message}}`. Copy service ID, template ID and public key.
4. Set `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_PHONE` and `NEXT_PUBLIC_EMAIL`.
5. Open `/admin`, log in with the owner account, and on the Products tab add dhotis (or press "Load sample dhotis").

## Deploy (free)
Push to GitHub, then on **Cloudflare Pages** (or Netlify) connect the repo:
build command `npm run build`, output directory `out`. Add every variable from `.env.local` in the host's settings.
Also add the live domain to Firebase Authorized domains.

## Notifications
- New order: email to owner and customer (EmailJS), and a live sound + banner + browser notification in the open admin panel.
- Status change: email to customer, plus a one-click "Notify on WhatsApp" button in the admin panel.
- Closed-app phone push and automatic WhatsApp messages need Firebase Cloud Functions (paid Blaze plan) or the WhatsApp Cloud API.

## Notes
- Update the business text in `src/lib/config.ts` and `src/app/about/page.tsx`.
- Tracking requires order ID and phone number. Keep Firestore rules from `firestore.rules`.
