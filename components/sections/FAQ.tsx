import type { FAQItem } from "../../data/sales-page";
import { CTAButton } from "../cta/CTAButton";
import { Eyebrow } from "../sales-page/Eyebrow";
import { Section } from "../sales-page/Section";

type FAQProps = {
  items: FAQItem[];
  title?: string;
  eyebrow?: string;
  showCTA?: boolean;
};

export function FAQ({
  items,
  eyebrow = "Questions",
  title = "Frequently Asked Questions",
  showCTA = true,
}: FAQProps) {
  return (
    <Section narrow>
      <Eyebrow>{eyebrow}</Eyebrow>

      <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <div className="mt-8 space-y-4">
        {items.map((item) => (
          <details
            key={item.question}
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:rounded-3xl"
          >
            <summary className="cursor-pointer list-none text-base font-black leading-7 text-[#0F2A1D] sm:text-lg">
              <span className="mr-2 text-[#15803D]">+</span>
              {item.question}
            </summary>

            <p className="mt-4 text-base leading-8 text-slate-700">
              {item.answer}
            </p>
          </details>
        ))}
      </div>

      {showCTA && (
        <div className="mt-9">
          <CTAButton eventName="FAQ_CTA_Click">
            Order Now — Pay When It Arrives
          </CTAButton>
        </div>
      )}
    </Section>
  );
}