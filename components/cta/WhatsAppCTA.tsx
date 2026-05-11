"use client";

import { siteConfig } from "../../config/site";
import { trackBrowserEvent } from "../../lib/analytics/meta-pixel";

export function WhatsAppCTA() {
  const message = encodeURIComponent(
    "Hello, I want to order the Terahertz Blower."
  );

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`}
      onClick={() => trackBrowserEvent("WhatsApp_Click")}
      className="inline-flex items-center justify-center rounded-full border border-[#1F8A4C] px-7 py-4 font-black text-[#1F8A4C]"
    >
      Chat On WhatsApp
    </a>
  );
}
