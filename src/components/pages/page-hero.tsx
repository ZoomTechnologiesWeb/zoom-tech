import Image from "next/image";
import type { ReactNode } from "react";
import { BadgeCheck, Check, Headset, ShieldCheck, Wrench } from "lucide-react";
import { CtaLink, type ButtonVariant } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

type HeroLink = {
  label: string;
  href: string;
  external?: boolean;
  variant?: ButtonVariant;
};

type PageHeroProps = {
  crumb: string;
  title: ReactNode;
  description: ReactNode;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  primary: HeroLink;
  secondary?: HeroLink;
};

const capabilities = [
  "Professional installation",
  "Genuine products",
  "Local support",
] as const;

const solutionTypes = [
  { label: "CCTV systems", icon: BadgeCheck },
  { label: "Access control", icon: ShieldCheck },
  { label: "Monitoring", icon: Wrench },
  { label: "Support", icon: Headset },
] as const;

export function PageHero({
  crumb,
  title,
  description,
  image,
  imageAlt,
  imageClassName,
  primary,
  secondary,
}: PageHeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden bg-sky-50"
      aria-labelledby="page-hero-heading"
    >
      <div className="container-x relative grid items-center gap-10 py-6 pb-9 sm:gap-10 sm:py-8 sm:pb-10 lg:min-h-[28rem] lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 lg:py-10">
        <Reveal>
          <div className="max-w-[43rem]">
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.17em] text-slate-600 uppercase sm:text-[12px]">
              <span className="h-0.5 w-8 bg-accent-600" aria-hidden="true" />
              <span>ZOOM TECHNOLOGIES / {crumb}</span>
            </div>
            <h1
              id="page-hero-heading"
              className="mt-5 text-[clamp(2.65rem,5.5vw,4.8rem)] leading-[0.98] font-extrabold tracking-[-0.05em] text-navy-950 sm:mt-6"
            >
              {title}
            </h1>
            <p className="mt-6 max-w-[39rem] text-[16px] leading-7 text-slate-600 sm:mt-7 sm:text-[17px] sm:leading-8">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaLink
                href={primary.href}
                variant={primary.variant}
                target={primary.external ? "_blank" : undefined}
                rel={primary.external ? "noopener noreferrer" : undefined}
                className="w-full text-center sm:w-auto"
              >
                {primary.label}
              </CtaLink>
              {secondary ? (
                <CtaLink
                  href={secondary.href}
                  variant={secondary.variant ?? "secondary"}
                  target={secondary.external ? "_blank" : undefined}
                  rel={secondary.external ? "noopener noreferrer" : undefined}
                  className="w-full text-center sm:w-auto"
                >
                  {secondary.label}
                </CtaLink>
              ) : null}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-slate-200 pt-5">
              {capabilities.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-2 text-[13px] font-medium whitespace-nowrap text-slate-600"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-600 text-white">
                    <Check
                      className="h-3 w-3"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  {capability}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="relative">
          <div
            className="absolute -top-4 -right-4 h-24 w-24 rounded-2xl bg-accent-600 sm:-top-5 sm:-right-5 sm:h-32 sm:w-32"
            aria-hidden="true"
          />
          <div className="group relative aspect-[1.1/1] overflow-hidden rounded-[1.65rem] border border-sky-200 bg-sky-100 shadow-card sm:aspect-[1.3/1]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
              className={`${imageClassName ?? "object-cover object-center"} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
            />
            <div className="absolute inset-x-4 top-4 flex justify-end sm:inset-x-6 sm:top-6">
              <div className="max-w-[17rem] rounded-2xl border border-sky-200 bg-white p-3.5 shadow-card sm:p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-accent-600">
                    <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13px] leading-5 font-bold text-navy-950">
                      Protection that stays visible
                    </p>
                    <p className="mt-1 text-[10px] font-bold tracking-[0.08em] text-accent-700 uppercase">
                      CCTV · Access · Monitoring
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute inset-x-4 bottom-4 hidden grid-cols-4 gap-2 sm:grid sm:inset-x-6 sm:bottom-6">
              {solutionTypes.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200 bg-white px-2 py-2.5 text-center shadow-card"
                >
                  <Icon
                    className="mx-auto h-4 w-4 text-accent-600"
                    aria-hidden="true"
                  />
                  <span className="mt-1 block text-[9px] leading-3 font-bold text-navy-950 uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
            {solutionTypes.map(({ label }) => (
              <span
                key={label}
                className="rounded-lg border border-sky-200 bg-white px-2.5 py-2 text-center text-[10px] font-bold tracking-[0.04em] text-navy-950 uppercase shadow-sm"
              >
                {label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
