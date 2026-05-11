type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`rounded-full bg-[#1F8A4C] px-6 py-3 font-black text-white ${className}`}
      {...props}
    />
  );
}
