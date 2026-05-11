type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export function Select(props: SelectProps) {
  return <select className="w-full rounded-2xl border p-4" {...props} />;
}
