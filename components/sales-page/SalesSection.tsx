import type { ReactNode } from "react";

type SalesSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  narrow?: boolean;
};

export function SalesSection({
  children,
  className = "",
  id,
  narrow = false,
}: SalesSectionProps) {
  return (
    <section
      id={id}
      className={`px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24 ${className}`}
    >
      <div className={`mx-auto ${narrow ? "max-w-4xl" : "max-w-7xl"}`}>
        {children}
      </div>
    </section>
  );
}