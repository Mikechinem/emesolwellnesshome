import { SectionWrapper } from "../sales-page/SectionWrapper";

const trustItems = [
  "WhatsApp order confirmation",
  "Product checked before dispatch",
  "Nationwide delivery available",
  "Pay on delivery where available",
  "Usage guidance after purchase",
  "Real support before and after delivery",
];

export function DeliveryTrust() {
  return (
    <SectionWrapper>
      <div className="rounded-[2rem] bg-[#102A1E] p-8 text-white md:p-12">
        <p className="text-sm font-black uppercase tracking-wide text-[#F6B443]">
          Delivery and trust
        </p>
        <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
          Real product. Real support. Real delivery.
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {trustItems.map((item) => (
            <div key={item} className="rounded-2xl bg-white/10 p-5 font-bold">
              {item}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
