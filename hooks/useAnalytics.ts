"use client";

import { trackBrowserEvent } from "../lib/analytics/meta-pixel";

export function useAnalytics() {
  return {
    track: trackBrowserEvent,
  };
}
