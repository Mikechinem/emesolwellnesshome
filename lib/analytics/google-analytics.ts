type WindowWithGtag = Window & {
  gtag?: (...args: unknown[]) => void;
};

export function trackGAEvent(eventName: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const win = window as WindowWithGtag;

  if (typeof win.gtag === "function") {
    win.gtag("event", eventName, data);
  }
}
