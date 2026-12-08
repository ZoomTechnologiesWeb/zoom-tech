import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonStyles = {
  primary:
    "group inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-5 py-3.5 text-[15px] font-semibold text-white shadow-button transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-700 active:translate-y-0 active:scale-[0.99]",
  secondary:
    "group inline-flex items-center justify-center gap-2 rounded-lg border border-navy-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 ease-out hover:-translate-y-0.5 hover:border-navy-300 hover:bg-navy-50 active:translate-y-0 active:scale-[0.99]",
  navy:
    "group inline-flex items-center justify-center gap-2 rounded-lg bg-navy-950 px-5 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-800 active:translate-y-0 active:scale-[0.99]",
  white:
    "group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-navy-50 active:translate-y-0 active:scale-[0.99]",
  outlineLight:
    "group inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/[0.04] px-5 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 active:translate-y-0 active:scale-[0.99]",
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
