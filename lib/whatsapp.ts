import { siteConfig } from "../config/site";

type WhatsAppOrderPayload = {
  fullName?: string;
  phone?: string;
  whatsapp?: string;
  state?: string;
  packageId?: string;
  paymentOption?: string;
};

export function createWhatsAppOrderUrl(order: WhatsAppOrderPayload = {}) {
  const message = encodeURIComponent(
    `Hello, I want to order the Terahertz Blower.

Name: ${order.fullName || ""}
Phone: ${order.phone || ""}
WhatsApp: ${order.whatsapp || ""}
State: ${order.state || ""}
Package: ${order.packageId || ""}
Payment Option: ${order.paymentOption || ""}`
  );

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}