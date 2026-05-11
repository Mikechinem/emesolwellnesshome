"use client";

import { OrderFormStandard } from "./OrderFormStandard";

type Props = {
  cta?: string;
};

export function OrderFormShort({ cta = "Reserve My Blower" }: Props) {
  return <OrderFormStandard cta={cta} />;
}
