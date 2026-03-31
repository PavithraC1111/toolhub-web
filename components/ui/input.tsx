import { type InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={[
        "h-12 w-full rounded-2xl border border-white/15 bg-quickqr-card px-4 text-sm text-white placeholder:text-zinc-500",
        "outline-none transition focus:border-quickqr-primary/80 focus:ring-2 focus:ring-quickqr-primary/30",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
