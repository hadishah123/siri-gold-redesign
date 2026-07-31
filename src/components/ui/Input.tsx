import { cn } from "@/lib/cn";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({
  className,
  ...props
}: InputProps) {
  return (
    <input
      className={cn(
        "h-14 w-full rounded-2xl border border-gray-200 bg-white px-4 outline-none transition-all focus:border-[#C9A227]",
        className
      )}
      {...props}
    />
  );
}