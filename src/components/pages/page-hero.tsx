import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { CtaLink, type ButtonVariant } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";

type HeroLink = {
  label: string;
  href: string;
  external?: boolean;
  variant?: ButtonVariant;
};

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  primary: HeroLink;
  secondary?: HeroLink;
};

export function PageHero({
  eyebrow,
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
      className="relative isolate overflow-hidden bg-ice"
      aria-labelledby="page-hero-heading"
    >
      <div
        className="absolute inset-0 -z-10 bg-grid-soft opacity-60 [mask-image:linear-gradient(to_right,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-28 top-8 -z-10 h-80 w-80 rounded-full bg-brand-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:gap-16">
          <Reveal>
            <div className="max-w-[44rem]">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h1
                id="page-hero-heading"
                className="mt-6 text-[clamp(2.2rem,4.8vw,3.7rem)] leading-[1.06] font-bold text-navy-950"
              >
                {title}
              </h1>
              <p className="mt-6 max-w-[39rem] text-[16px] leading-8 text-slate-600 sm:text-[17px] sm:leading-9">
                {description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CtaLink
                  href={primary.href}
                  variant={primary.variant}
                  target={primary.external ? "_blank" : undefined}
                  rel={primary.external ? "noopener noreferrer" : undefined}
                >
                  {primary.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
                </CtaLink>
                {secondary ? (
                  <CtaLink
                    href={secondary.href}
                    variant={secondary.variant ?? "secondary"}
                    target={secondary.external ? "_blank" : undefined}
                    rel={secondary.external ? "noopener noreferrer" : undefined}
                  >
                    {secondary.label}
                  </CtaLink>
                ) : null}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="relative">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/80 bg-white shadow-soft ring-1 ring-slate-900/5">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className={`${imageClassName ?? "object-cover object-center"} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
