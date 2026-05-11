import type { SalesPageVariant } from "../../config/variants";
import { CTAButton } from "../cta/CTAButton";

type Props = {
  variant: SalesPageVariant;
};

export function HeroVideoDemo({ variant }: Props) {
  return (
    <section className="bg-[#F8FBF8] px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-[#EEF7EF] px-4 py-2 text-sm font-bold text-[#1F8A4C]">
            {variant.eyebrow}
          </p>

          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
            {variant.headline}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-700 md:text-xl">
            {variant.subheadline}
          </p>

          <div className="mt-8">
            <CTAButton href="#order-form" eventName="Hero_Video_CTA_Click">
              {variant.cta}
            </CTAButton>
          </div>
        </div>

        <div className="rounded-[2rem] bg-[#102A1E] p-4 shadow-xl">
          <div className="grid aspect-video place-items-center rounded-[1.5rem] bg-black text-center text-white">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-[#F6B443]">
                Demo Video Area
              </p>
              <p className="mt-2 text-white/80">
                Add your product demo video in public/videos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
