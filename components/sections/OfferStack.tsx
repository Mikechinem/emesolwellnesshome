import type { SalesPageVariant } from "../../config/variants";
import { offers } from "../../config/offers";
import { OrderFormStandard } from "../forms/OrderFormStandard";
import { OrderFormShort } from "../forms/OrderFormShort";
import { OrderFormWhatsAppFirst } from "../forms/OrderFormWhatsAppFirst";
import { SectionWrapper } from "../sales-page/SectionWrapper";

type Props = {
  variant: SalesPageVariant;
};

export function OfferStack({ variant }: Props) {
  const offer = offers.homeBodyComfortKit;

  const Form =
    variant.formType === "short"
      ? OrderFormShort
      : variant.formType === "whatsappFirst"
      ? OrderFormWhatsAppFirst
      : OrderFormStandard;

  return (
    <SectionWrapper className="bg-white">
      <div id="order-form" className="grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-[#1F8A4C]">
            Today’s offer
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
            Get the {offer.name}
          </h2>

          <div className="mt-6 rounded-3xl bg-[#F8FBF8] p-6">
            <p className="text-sm font-bold text-slate-500 line-through">{offer.oldPrice}</p>
            <p className="text-5xl font-black text-[#102A1E]">{offer.price}</p>

            <ul className="mt-6 space-y-3">
              {offer.items.map((item) => (
                <li key={item} className="rounded-2xl bg-white p-4 font-bold shadow-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Form cta={variant.cta} />
      </div>
    </SectionWrapper>
  );
}
