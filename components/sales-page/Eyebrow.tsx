import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "green" | "red" | "gold";
};

export function Eyebrow({ children, tone = "green" }: EyebrowProps) {
  const tones = {
    green: "bg-[#DCFCE7] text-[#166534]",
    red: "bg-[#FEE2E2] text-[#991B1B]",
    gold: "bg-[#FEF3C7] text-[#92400E]",
  };

  return (
    <p
      className={`inline-flex rounded-full px-4 py-2 text-xs font-black uppercase tracking-[0.18em] ${tones[tone]}`}
    >
      {children}
    </p>
  );
}