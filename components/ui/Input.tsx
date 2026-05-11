type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input(props: InputProps) {
  return <input className="w-full rounded-2xl border p-4" {...props} />;
}
