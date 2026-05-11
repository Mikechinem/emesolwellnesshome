type Props = {
  children: React.ReactNode;
};

export function SubHeadline({ children }: Props) {
  return <p className="mt-5 text-lg leading-8 text-slate-700 md:text-xl">{children}</p>;
}
