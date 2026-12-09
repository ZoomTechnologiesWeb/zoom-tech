"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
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
      className="inline-flex h-11 min-w-20 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-[11px] font-bold tracking-[0.08em] text-navy-950 uppercase transition duration-300 ease-out hover:border-navy-950 hover:bg-navy-950 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-white disabled:hover:text-navy-950"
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
      className="relative scroll-mt-28 overflow-hidden bg-white py-8 md:scroll-mt-40 lg:py-12"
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
          className="no-scrollbar -mx-5 mt-8 flex items-stretch snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:mt-9 lg:gap-5"
          role="region"
          aria-label="Recent installation projects carousel"
          tabIndex={0}
        >
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 60}
              className="h-full w-[85%] shrink-0 snap-start sm:w-[56%] lg:w-[calc((100%-2.5rem)/3)]"
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 56vw, 85vw"
                    className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 rounded-md bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-navy-950 uppercase shadow-sm">
                    {project.category}
                  </span>
                  <a
                    href={whatsappUrl(
                      `Hi ZOOM TECHNOLOGIES, I'd like a security solution similar to your "${project.title}" project.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about a project like ${project.title}`}
                    className="absolute top-4 right-4 inline-flex h-9 items-center justify-center rounded-full border border-white bg-white px-3 text-[10px] font-bold tracking-[0.08em] text-navy-950 uppercase shadow-sm transition duration-300 hover:border-accent-200 hover:text-accent-700"
                  >
                    View
                  </a>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="line-clamp-2 font-display text-xl leading-snug font-bold text-navy-950 sm:text-[1.3rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14px] leading-6 text-slate-500">
                    {project.blurb}
                  </p>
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
          <div className="mt-8 flex flex-col gap-5 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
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
