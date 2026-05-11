"use client";

import { CTAButton } from "../cta/CTAButton";

type StickyCTAProps = {
  cta: string;
};

export function StickyCTA({ cta }: StickyCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t bg-white/95 p-3 shadow-lg backdrop-blur md:hidden">
      <CTAButton href="#order-form" eventName="Sticky_CTA_Click">
        {cta}
      </CTAButton>
    </div>
  );
}
