import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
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
      className="relative isolate overflow-hidden bg-mist"
      aria-labelledby="page-hero-heading"
    >
      <div
        className="absolute inset-x-0 top-0 -z-10 h-80 bg-gradient-to-b from-navy-100/50 to-transparent"
        aria-hidden="true"
      />
      <div className="container-x relative py-10 sm:py-14 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:gap-16">
          <Reveal>
            <div className="max-w-[44rem]">
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-[12.5px] font-medium text-slate-500">
                  <li>
                    <Link
                      href="/"
                      className="transition hover:text-navy-950"
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="h-3.5 w-3.5 text-slate-300" />
                  </li>
                  <li>
                    <span aria-current="page" className="text-navy-950">
                      {crumb}
                    </span>
                  </li>
                </ol>
              </nav>
              <h1
                id="page-hero-heading"
                className="mt-5 text-[clamp(2.3rem,4.8vw,3.7rem)] leading-[1.02] font-extrabold tracking-[-0.035em] text-navy-950"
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
            <div
              className="absolute -top-3 -right-3 hidden h-20 w-20 bg-accent-600 sm:block lg:-top-4 lg:-right-4 lg:h-24 lg:w-24"
              aria-hidden="true"
            />
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950 shadow-soft">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={`${imageClassName ?? "object-cover object-center"} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
