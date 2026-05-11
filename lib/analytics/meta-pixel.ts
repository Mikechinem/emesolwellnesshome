type WindowWithTracking = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export function trackBrowserEvent(
  eventName: string,
  data: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;

  const win = window as WindowWithTracking;

  if (typeof win.fbq === "function") {
    win.fbq("trackCustom", eventName, data);
  }

  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, data);
  }

  try {
    const blob = new Blob(
      [
        JSON.stringify({
          eventName,
          data,
          page: window.location.pathname,
          timestamp: Date.now(),
        }),
      ],
      { type: "application/json" }
    );

    navigator.sendBeacon("/api/tracking", blob);
  } catch {
    // Tracking should never break conversion flow.
  }
}