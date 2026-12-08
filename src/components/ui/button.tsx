import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = {
  primary:
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-600 px-5 py-3.5 text-[15px] font-semibold text-white shadow-button transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-700 hover:shadow-[0_18px_34px_-14px_rgba(185,28,28,0.6)] active:translate-y-0 active:scale-[0.99]",
  secondary:
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-navy-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-300 hover:bg-accent-50 hover:text-accent-700 hover:shadow-[0_16px_30px_-22px_rgba(17,19,31,0.4)] active:translate-y-0 active:scale-[0.99]",
  navy:
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-navy-950 px-5 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-[0_18px_34px_-18px_rgba(17,19,31,0.55)] active:translate-y-0 active:scale-[0.99]",
  white:
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-50 hover:shadow-[0_18px_34px_-22px_rgba(17,19,31,0.35)] active:translate-y-0 active:scale-[0.99]",
  outlineLight:
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/[0.04] px-5 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 hover:shadow-[0_18px_34px_-20px_rgba(0,0,0,0.5)] active:scale-[0.99]",
} as const;

export type ButtonVariant = keyof typeof buttonStyles;

type CtaLinkProps = ComponentProps<"a"> & {
  variant?: ButtonVariant;
};

export function CtaLink({
  variant = "primary",
  className,
  children,
  ...props
}: CtaLinkProps) {
  return (
    <a className={cn(buttonStyles[variant], className)} {...props}>
      {children}
    </a>
  );
}
