import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-semibold tracking-[0.16em] uppercase",
        tone === "light"
          ? "border-brand-100 bg-white text-brand-700 shadow-sm"
          : "border-white/15 bg-white/[0.07] text-white/80 backdrop-blur",
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "light" ? "bg-brand-500" : "bg-sky-300",
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
  titleClassName,
  descriptionClassName,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Eyebrow tone={tone} className="mb-5">
          {eyebrow}
        </Eyebrow>
      ) : null}
      <h2
        className={cn(
          "text-[2rem] leading-[1.1] font-bold sm:text-[2.5rem] lg:text-[2.9rem]",
          tone === "dark" ? "text-white" : "text-navy-900",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-[15.5px] leading-7",
            align === "center" && "mx-auto max-w-2xl",
            tone === "dark" ? "text-white/70" : "text-slate-600",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
