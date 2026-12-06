"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects, whatsappUrl } from "@/lib/site";

function CarouselButton({
  direction,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={
        direction === "previous"
          ? "Show previous installations"
          : "Show next installations"
      }
      className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-4 text-[14.5px] font-semibold text-navy-900 shadow-sm transition duration-300 ease-out hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-35"
    >
      {direction === "previous" ? "Previous" : "Next"}
    </button>
  );
}

export function Projects() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const element = scrollerRef.current;
    if (!element) return;
    setCanScrollPrev(element.scrollLeft > 8);
    setCanScrollNext(
      element.scrollLeft + element.clientWidth < element.scrollWidth - 8,
    );
  }, []);

  useEffect(() => {
    const element = scrollerRef.current;
    if (!element) return;

    updateScrollState();
    element.addEventListener("scroll", updateScrollState, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(element);

    return () => {
      element.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, [updateScrollState]);

  const scrollByPage = (direction: 1 | -1) => {
    const element = scrollerRef.current;
    if (!element) return;
    element.scrollBy({
      left: direction * Math.max(element.clientWidth * 0.85, 320),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 md:scroll-mt-36 lg:py-28"
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our Projects"
              title={
                <>
                  Recent <span className="text-brand-600">Installations</span>
                </>
              }
              description="A glimpse of the security systems we design and install for businesses, institutions and homes across Maharashtra."
              titleClassName="max-w-xl"
            />
          </Reveal>
          <Reveal delay={80} className="hidden shrink-0 sm:block">
            <div className="flex items-center gap-2">
              <CarouselButton
                direction="previous"
                disabled={!canScrollPrev}
                onClick={() => scrollByPage(-1)}
              />
              <CarouselButton
                direction="next"
                disabled={!canScrollNext}
                onClick={() => scrollByPage(1)}
              />
            </div>
          </Reveal>
        </div>

        <div
          ref={scrollerRef}
          className="no-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 sm:mx-0 sm:px-0 lg:gap-6"
          role="region"
          aria-label="Recent installation projects carousel"
          tabIndex={0}
        >
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 60}
              className="w-[84%] shrink-0 snap-start sm:w-[55%] lg:w-[calc((100%-3rem)/3)]"
            >
              <article className="group relative h-full w-full overflow-hidden rounded-3xl bg-navy-950 shadow-card ring-1 ring-slate-900/5">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 55vw, 84vw"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-2 text-[12px] font-semibold tracking-[0.12em] text-navy-900 uppercase shadow-sm backdrop-blur">
                    {project.category}
                  </span>
                  <a
                    href={whatsappUrl(
                      `Hi ZOOM TECHNOLOGIES, I'd like a security solution similar to your "${project.title}" project.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about a project like ${project.title}`}
                    className="absolute top-4 right-4 rounded-full bg-white/15 px-4 py-2 text-[14px] font-semibold text-white ring-1 ring-white/30 backdrop-blur transition duration-300 ease-out hover:bg-white hover:text-navy-950"
                  >
                    Enquire
                  </a>
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-7">
                    <p className="text-[12px] font-semibold tracking-[0.16em] text-brand-300 uppercase">
                      Installation {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-white sm:text-[1.35rem]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-[94%] text-[14.5px] leading-6 text-white/70">
                      {project.blurb}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 sm:hidden">
          <p className="text-[14px] font-medium text-slate-500">
            Swipe to explore
          </p>
          <div className="flex items-center gap-2">
            <CarouselButton
              direction="previous"
              disabled={!canScrollPrev}
              onClick={() => scrollByPage(-1)}
            />
            <CarouselButton
              direction="next"
              disabled={!canScrollNext}
              onClick={() => scrollByPage(1)}
            />
          </div>
        </div>

        <Reveal>
          <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-card sm:flex-row sm:items-center sm:justify-between lg:px-7">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 shadow-sm ring-1 ring-brand-100">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[16px] font-semibold text-navy-900">
                  Have a similar project in mind?
                </p>
                <p className="mt-1 text-[14.5px] leading-6 text-slate-600">
                  We&apos;ll plan, supply and install it end-to-end.
                </p>
              </div>
            </div>
            <CtaLink
              href="#contact"
              variant="secondary"
              className="px-6 py-3"
            >
              Discuss your project
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
