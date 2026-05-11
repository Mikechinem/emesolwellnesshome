import { CTAButton } from "../cta/CTAButton";
import type { SalesPageVariant } from "../../config/variants";

type Props = {
  variant: SalesPageVariant;
};

export function HeroPainkillerAngle({ variant }: Props) {
  return (
    <section className="relative overflow-hidden bg-[#F8FBF8] px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-[#EEF7EF] px-4 py-2 text-sm font-bold text-[#1F8A4C]">
            {variant.eyebrow}
          </p>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-[#102A1E] md:text-6xl">
            {variant.headline}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-700 md:text-xl">
            {variant.subheadline}
          </p>

          <ul className="mt-6 space-y-3">
            {variant.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-base text-slate-800">
                <span className="mt-1 h-5 w-5 rounded-full bg-[#1F8A4C]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <CTAButton href="#order-form" eventName="Hero_CTA_Click">
              {variant.cta}
            </CTAButton>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-slate-700">
            <span>Secure & Private</span>
            <span>•</span>
            <span>Nationwide Delivery</span>
            <span>•</span>
            <span>Pay on Delivery where available</span>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-6 shadow-xl">
          <div className="grid aspect-square place-items-center rounded-[1.5rem] bg-[#EEF7EF] p-8 text-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-[#1F8A4C]">
                Product Visual
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#102A1E]">
                Terahertz Blower
              </h2>
              <p className="mt-3 text-slate-700">
                Add your product image in public/images/product and replace this placeholder.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
