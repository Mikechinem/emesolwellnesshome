import {
  salesPageVariants,
  type SalesPageVariantKey,
} from "../../config/variants";

import { HeroPainkillerAngle } from "../hero/HeroPainkillerAngle";
import { HeroBeforeAfter } from "../hero/HeroBeforeAfter";
import { HeroVideoDemo } from "../hero/HeroVideoDemo";

import { PainAgitation } from "../sections/PainAgitation";
import { WhoItsFor } from "../sections/WhoItsFor";
import { HowItHelps } from "../sections/HowItHelps";
import { BodyAreas } from "../sections/BodyAreas";
import { DemoSection } from "../sections/DemoSection";
import { DifferenceSection } from "../sections/DifferenceSection";
import { Testimonials } from "../sections/Testimonials";
import { DeliveryTrust } from "../sections/DeliveryTrust";
import { Guarantee } from "../sections/Guarantee";
import { OfferStack } from "../sections/OfferStack";
import { FAQ } from "../sections/FAQ";
import { FinalPS } from "../sections/FinalPS";
import { StickyCTA } from "./StickyCTA";

type Props = {
  variant: SalesPageVariantKey;
};

export function SalesPageRenderer({ variant }: Props) {
  const page = salesPageVariants[variant];

  const Hero =
    page.heroType === "beforeAfter"
      ? HeroBeforeAfter
      : page.heroType === "videoDemo"
      ? HeroVideoDemo
      : HeroPainkillerAngle;

  return (
    <main className="min-h-screen bg-[#F8FBF8] text-[#102A1E]">
      <Hero variant={page} />
      <PainAgitation />
      <WhoItsFor />
      <HowItHelps />
      <BodyAreas />
      <DemoSection />
      <DifferenceSection />
      <Testimonials />
      <DeliveryTrust />
      <Guarantee />
      <OfferStack variant={page} />
      <FAQ />
      <FinalPS cta={page.cta} />
      <StickyCTA cta={page.cta} />
    </main>
  );
}
