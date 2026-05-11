import type { SalesPageVariant } from "../../config/variants";
import { CTAButton } from "../cta/CTAButton";

type Props = {
  variant: SalesPageVariant;
};

export function HeroBeforeAfter({ variant }: Props) {
  return (
    <section className="bg-[#F8FBF8] px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 inline-flex rounded-full bg-[#EEF7EF] px-4 py-2 text-sm font-bold text-[#1F8A4C]">
          {variant.eyebrow}
        </p>

        <h1 className="max-w-5xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
          {variant.headline}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700 md:text-xl">
          {variant.subheadline}
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h3 className="text-2xl font-black">Before</h3>
            <p className="mt-3 text-slate-700">
              Painkillers, balms, hot water, massage, and still waking up to the same discomfort.
            </p>
          </div>

          <div className="rounded-3xl bg-[#102A1E] p-6 text-white shadow-sm">
            <h3 className="text-2xl font-black">After</h3>
            <p className="mt-3 text-white/80">
              A reusable home comfort device you can use when your body starts disturbing you.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <CTAButton href="#order-form" eventName="Hero_Before_After_CTA_Click">
            {variant.cta}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
