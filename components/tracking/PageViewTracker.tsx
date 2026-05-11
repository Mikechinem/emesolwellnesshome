"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackBrowserEvent } from "../../lib/analytics/meta-pixel";

export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    trackBrowserEvent("PageView");
  }, [pathname]);

  return null;
}
