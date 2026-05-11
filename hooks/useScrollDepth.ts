"use client";

import { useEffect } from "react";
import { trackBrowserEvent } from "../lib/analytics/meta-pixel";

export function useScrollDepth() {
  useEffect(() => {
    const fired = new Set<number>();

    function handleScroll() {
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = Math.round((scrollTop / documentHeight) * 100);

      [25, 50, 75, 90].forEach((depth) => {
        if (percent >= depth && !fired.has(depth)) {
          fired.add(depth);
          trackBrowserEvent(`ScrollDepth_${depth}`);
        }
      });
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
}
