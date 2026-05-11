"use client";

export function useWhatsAppRedirect() {
  function redirectToWhatsApp(url: string) {
    window.location.href = url;
  }

  return { redirectToWhatsApp };
}
