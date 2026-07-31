import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-2xl bg-[#C9A227] px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-[1.02] active:scale-95",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}