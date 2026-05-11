"use client";

import type { ReactNode } from "react";
import { trackBrowserEvent } from "../../lib/analytics/meta-pixel";

type CTAButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "dark";
  eventName?: string;
  className?: string;
};

export function CTAButton({
  children,
  href = "#order-form",
  variant = "primary",
  eventName = "CTA_Click",
  className = "",
}: CTAButtonProps) {
  const styles = {
    primary:
      "bg-[#15803D] text-white shadow-[0_16px_34px_rgba(21,128,61,0.28)] hover:bg-[#166534]",
    secondary:
      "bg-white text-[#14532D] ring-2 ring-[#15803D] hover:bg-[#F0FDF4]",
    dark: "bg-[#0F2A1D] text-white hover:bg-[#06170F]",
  };

  return (
    <a
      href={href}
      onClick={() => trackBrowserEvent(eventName)}
      className={`inline-flex min-h-14 w-full items-center justify-center rounded-full px-5 py-4 text-center text-sm font-black leading-tight transition duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-green-200 sm:px-7 sm:text-base md:w-auto ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}