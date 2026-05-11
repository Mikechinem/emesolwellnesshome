type BadgeProps = {
  children: React.ReactNode;
};

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex rounded-full bg-[#EEF7EF] px-4 py-2 text-sm font-bold text-[#1F8A4C]">
      {children}
    </span>
  );
}
