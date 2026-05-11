import { CTAButton } from "./CTAButton";
import { WhatsAppCTA } from "./WhatsAppCTA";

export function CTAGroup() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <CTAButton>Order Now</CTAButton>
      <WhatsAppCTA />
    </div>
  );
}
