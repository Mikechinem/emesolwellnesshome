"use client";

import { WhatsAppCTA } from "../cta/WhatsAppCTA";
import { OrderFormStandard } from "./OrderFormStandard";

type Props = {
  cta?: string;
};

export function OrderFormWhatsAppFirst({ cta = "Submit Order" }: Props) {
  return (
    <div className="space-y-5">
      <div className="rounded-[2rem] bg-[#F8FBF8] p-6">
        <h3 className="text-2xl font-black">Want to confirm first?</h3>
        <p className="mt-3 text-slate-700">
          Chat with support on WhatsApp before placing your order.
        </p>
        <div className="mt-5">
          <WhatsAppCTA />
        </div>
      </div>

      <OrderFormStandard cta={cta} />
    </div>
  );
}
