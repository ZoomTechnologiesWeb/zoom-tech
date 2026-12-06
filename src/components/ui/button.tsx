import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = {
  primary:
    "group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-7 py-3.5 text-[15px] font-semibold text-white shadow-glow transition duration-300 ease-out hover:-translate-y-0.5 hover:from-brand-700 hover:to-brand-600 hover:shadow-[0_22px_50px_-18px_rgba(24,87,240,0.6)] active:translate-y-0 active:scale-[0.98]",
  secondary:
    "group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 text-[15px] font-semibold text-navy-900 shadow-[0_1px_2px_rgba(7,26,51,0.05),0_10px_24px_-18px_rgba(7,26,51,0.3)] transition duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 active:translate-y-0 active:scale-[0.98]",
  navy:
    "group inline-flex items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_2px_4px_rgba(7,26,51,0.1),0_20px_40px_-22px_rgba(7,26,51,0.7)] transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-900 active:translate-y-0 active:scale-[0.98]",
  white:
    "group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-navy-900 shadow-[0_2px_4px_rgba(0,0,0,0.06),0_18px_40px_-18px_rgba(0,0,0,0.35)] transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand-50 hover:text-brand-700 active:translate-y-0 active:scale-[0.98]",
  outlineLight:
    "group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 active:translate-y-0 active:scale-[0.98]",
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
