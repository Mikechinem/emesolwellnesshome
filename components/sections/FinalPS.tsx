import { CTAButton } from "../cta/CTAButton";
import { SectionWrapper } from "../sales-page/SectionWrapper";

type Props = {
  cta: string;
};

export function FinalPS({ cta }: Props) {
  return (
    <SectionWrapper className="pb-28">
      <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#102A1E] p-8 text-white md:p-12">
        <h2 className="text-3xl font-black md:text-5xl">P.S.</h2>
        <p className="mt-5 text-lg leading-8 text-white/80">
          The worst thing is not just the pain. It is waiting until it starts controlling
          how you sleep, move, work, and enjoy your day. But with the Home Body Comfort Kit,
          you can bring soothing body comfort closer to you and start using it from home.
        </p>

        <div className="mt-8">
          <CTAButton href="#order-form" eventName="Final_PS_CTA_Click">
            {cta}
          </CTAButton>
        </div>
      </div>
    </SectionWrapper>
  );
}
