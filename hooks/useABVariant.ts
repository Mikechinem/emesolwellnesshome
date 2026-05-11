"use client";

import { useSearchParams } from "next/navigation";
import type { SalesPageVariantKey } from "../config/variants";

export function useABVariant(defaultVariant: SalesPageVariantKey = "v1") {
  const searchParams = useSearchParams();
  return (searchParams.get("variant") as SalesPageVariantKey) || defaultVariant;
}
