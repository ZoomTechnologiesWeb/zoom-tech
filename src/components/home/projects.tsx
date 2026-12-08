"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;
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
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy-950 transition duration-300 ease-out hover:border-navy-950 hover:bg-navy-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-navy-950"
    >
      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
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

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByPage(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByPage(-1);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-28 overflow-hidden bg-white py-20 md:scroll-mt-40 lg:py-28"
    >
      <div className="container-x">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              title={
                <>
                  Recent <span className="text-accent-600">Installations</span>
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
          onKeyDown={onKeyDown}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:mt-12 lg:gap-5"
          role="region"
          aria-label="Recent installation projects carousel"
          tabIndex={0}
        >
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 60}
              className="w-[85%] shrink-0 snap-start sm:w-[56%] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <article className="group relative overflow-hidden rounded-2xl bg-navy-950 shadow-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 56vw, 85vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/35 to-navy-950/5"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 left-4 rounded-md bg-white/95 px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-navy-950 uppercase shadow-sm backdrop-blur">
                    {project.category}
                  </span>
                  <a
                    href={whatsappUrl(
                      `Hi ZOOM TECHNOLOGIES, I'd like a security solution similar to your "${project.title}" project.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about a project like ${project.title}`}
                    className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition duration-300 hover:border-white hover:bg-white hover:text-navy-950"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <h3 className="font-display text-xl leading-snug font-bold text-white sm:text-[1.3rem]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-[94%] text-[14px] leading-6 text-white/70">
                      {project.blurb}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 sm:hidden">
          <p className="text-[13px] font-medium text-slate-500">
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
          <div className="mt-10 flex flex-col gap-5 border-t border-slate-200 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[14.5px] leading-7 text-slate-500">
              <span className="font-semibold text-navy-950">
                Have a similar project in mind?
              </span>{" "}
              We&apos;ll plan, supply and install it end-to-end.
            </p>
            <CtaLink href="/contact" variant="secondary" className="shrink-0">
              Discuss your project
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
