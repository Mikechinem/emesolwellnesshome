"use client";

import { useSearchParams } from "next/navigation";

export function useUTMParams() {
  const searchParams = useSearchParams();

  return {
    utm_source: searchParams.get("utm_source") || "",
    utm_medium: searchParams.get("utm_medium") || "",
    utm_campaign: searchParams.get("utm_campaign") || "",
    utm_content: searchParams.get("utm_content") || "",
    utm_term: searchParams.get("utm_term") || "",
  };
}
