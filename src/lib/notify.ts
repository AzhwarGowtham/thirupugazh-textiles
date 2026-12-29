import { SITE, inr } from "./config";
import type { Order } from "./types";

// Free email via EmailJS (https://www.emailjs.com). One generic template with
// variables: to_email, subject, message, to_name. See README for setup.
const svc = process.env.NEXT_PUBLIC_EMAILJS_SERVICE;
const tpl = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE;
const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export async function sendEmail(to_email: string, to_name: string, subject: string, message: string) {
  if (!svc || !tpl || !key || !to_email) return false;
  try {
    const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: svc,
        template_id: tpl,
        user_id: key,
        template_params: { to_email, to_name, subject, message },
      }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

const orderLines = (o: Order) =>
  o.items.map((i) => `- ${i.name} x ${i.qty} = ${inr(i.price * i.qty)}`).join("\n");

export function notifyNewOrder(o: Order) {
  const body = `Order ${o.id}\nCustomer: ${o.name} (${o.phone})\nAddress: ${o.address} - ${o.pincode}\n\n${orderLines(o)}\n\nTotal: ${inr(o.total)}`;
  sendEmail(SITE.email, SITE.name, `New order ${o.id}`, body);
  if (o.email)
    sendEmail(o.email, o.name, `Your order ${o.id} is placed - ${SITE.name}`,
      `Hi ${o.name},\n\nThank you for your order.\n\n${orderLines(o)}\n\nTotal: ${inr(o.total)}\n\nTrack it any time using order ID ${o.id}.`);
}

export function notifyStatus(o: Order) {
  if (!o.email) return;
  const extra = o.trackingId ? `\nCourier: ${o.courier || "-"}\nTracking ID: ${o.trackingId}` : "";
  sendEmail(o.email, o.name, `Order ${o.id}: ${o.status}`,
    `Hi ${o.name},\n\nYour order ${o.id} is now: ${o.status}.${extra}\n\n- ${SITE.name}`);
}

export function notifyMessage(name: string, phone: string, message: string) {
  sendEmail(SITE.email, SITE.name, `New enquiry from ${name}`, `Name: ${name}\nPhone: ${phone}\n\n${message}`);
}
