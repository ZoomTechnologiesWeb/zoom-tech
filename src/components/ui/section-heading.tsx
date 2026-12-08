import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  align = "center",
  tone = "light",
  className,
  titleClassName,
  descriptionClassName,
}: {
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
      <h2
        className={cn(
          "text-[2rem] leading-[1.08] font-bold sm:text-[2.5rem] lg:text-[2.9rem]",
          tone === "dark" ? "text-white" : "text-navy-950",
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
