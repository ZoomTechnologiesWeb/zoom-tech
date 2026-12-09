"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  BadgeCheck,
  Building2,
  Calendar,
  Cctv,
  Fingerprint,
  Handshake,
  Headset,
  MonitorPlay,
  Phone,
  Shield,
  ShieldCheck,
  Users,
} from "lucide-react";
import { EffectFade, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { CtaLink } from "@/components/ui/button";
import { consultationUrl, contact } from "@/lib/site";
import { cn } from "@/lib/utils";

const slides = [
  {
    eyebrow: "Security systems for modern sites",
    titleLead: "See clearly.",
    titleScript: "Secure confidently.",
    description:
      "End-to-end CCTV, surveillance and access control designed around the way your home, business or institution actually works.",
    image: "/images/hero.png",
    alt: "Security cameras monitoring a modern building",
    imageClassName: "object-[82%_center]",
    trust: ["Professional Installation", "Genuine Products", "Local Support"],
  },
  {
    eyebrow: "Security technology that keeps up",
    titleLead: "Built to last.",
    titleScript: "Beyond handover.",
    description:
      "From site survey and supply to maintenance and upgrades, one accountable team keeps your security ready for what comes next.",
    image: "/images/cctv-banner.png",
    alt: "Outdoor CCTV camera installed at a commercial building",
    imageClassName: "object-[84%_center]",
    trust: ["Free Site Survey", "Responsive AMC", "Right-Sized Systems"],
  },
  {
    eyebrow: "Security training & skill development",
    titleLead: "Build real skills.",
    titleScript: "Protect with confidence.",
    description:
      "Hands-on CCTV, networking and access control training led by industry professionals - built for people who want practical, job-ready expertise.",
    image: "/images/training.png",
    alt: "Instructor leading a practical CCTV security training session",
    imageClassName: "object-[86%_center]",
    trust: ["Hands-On Sessions", "Industry Mentors", "Job-Oriented"],
  },
] as const;

const trustIcons = [ShieldCheck, BadgeCheck, Headset] as const;

const proofStats = [
  { value: "10+", label: "Years of Experience", icon: ShieldCheck },
  { value: "500+", label: "Installations", icon: Users },
  { value: "100+", label: "Happy Clients", icon: Building2 },
  { value: "24x7", label: "Support", icon: Handshake },
] as const;

const solutionTypes = [
  {
    label: "CCTV systems",
    detail: "Smart camera coverage",
    icon: Cctv,
  },
  {
    label: "Access control",
    detail: "Secure entry points",
    icon: Fingerprint,
  },
  {
    label: "Surveillance solutions",
    detail: "Live site visibility",
    icon: MonitorPlay,
  },
  {
    label: "Site security",
    detail: "Perimeter control",
    icon: Shield,
  },
] as const;

export function Hero() {
  const swiperRef = useRef<SwiperInstance | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      swiperRef.current?.slideNext();
    }, 7000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      aria-label="ZOOM TECHNOLOGIES security solutions"
      className="hero-swiper relative isolate overflow-hidden bg-[#eef6ff] text-navy-950"
    >
      <Swiper
        modules={[EffectFade, Keyboard]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        keyboard={{ enabled: true }}
        loop
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {slides.map((slide, index) => {
          const HeadingTag = index === 0 ? "h1" : "p";

          return (
            <SwiperSlide key={slide.titleScript}>
              <article className="relative isolate overflow-hidden bg-[#eef6ff] lg:flex lg:min-h-[calc(100svh-85px)] lg:flex-col lg:justify-center">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  className={cn(
                    "z-0 hidden object-cover transition-transform duration-[1600ms] ease-out lg:block",
                    slide.imageClassName,
                  )}
                />
                <div className="container-x relative z-10 w-full py-8 sm:py-10 lg:py-6">
                  <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
                    <div className="hero-in max-w-[42rem]">
                      <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-slate-600 uppercase sm:text-[12px]">
                        <span
                          className="h-[2px] w-9 bg-accent-600"
                          aria-hidden="true"
                        />
                        <span>{slide.eyebrow}</span>
                      </div>

                      <HeadingTag className="mt-4 text-[clamp(2.75rem,5.6vw,5.15rem)] leading-[0.96] font-extrabold tracking-[-0.055em] text-navy-950 drop-shadow-[0_2px_6px_rgba(255,255,255,0.8)] sm:mt-5">
                        <span className="block">{slide.titleLead}</span>
                        <span className="relative mt-1.5 block w-fit max-w-full pb-2">
                          <span className="font-script inline-block text-[0.96em] leading-[0.95] font-bold text-accent-600">
                            {slide.titleScript}
                          </span>
                          <svg
                            viewBox="0 0 320 20"
                            fill="none"
                            aria-hidden="true"
                            className="absolute -bottom-0.5 left-0 h-3.5 w-[86%] text-accent-600"
                            preserveAspectRatio="none"
                          >
                            <path
                              d="M4 13.5C68 5.5 172 2.5 316 8"
                              stroke="currentColor"
                              strokeWidth="6"
                              strokeLinecap="round"
                            />
                            <path
                              d="M30 18C104 11 210 10 288 14"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              opacity="0.5"
                            />
                          </svg>
                        </span>
                      </HeadingTag>

                      <p className="mt-5 max-w-[34rem] text-[15.5px] leading-7 text-slate-700 drop-shadow-[0_1px_4px_rgba(255,255,255,0.75)] sm:mt-6 sm:text-[16.5px] sm:leading-8">
                        {slide.description}
                      </p>

                      <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-6">
                        <CtaLink
                          href={consultationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          className="w-full px-4 text-[14px] sm:w-auto sm:px-5 xl:px-6 xl:text-[15px]"
                        >
                          <Calendar
                            className="h-[18px] w-[18px]"
                            aria-hidden="true"
                          />
                          Book a free site survey
                        </CtaLink>
                        <CtaLink
                          href={contact.phone.href}
                          variant="secondary"
                          className="w-full px-4 text-[14px] sm:w-auto sm:px-5 xl:px-6 xl:text-[15px]"
                        >
                          <Phone className="h-4 w-4" aria-hidden="true" />
                          Call our team
                        </CtaLink>
                      </div>

                      <div className="relative mt-7 h-[13.5rem] overflow-hidden border-y border-sky-200 bg-sky-100 lg:hidden">
                        <Image
                          src={slide.image}
                          alt={slide.alt}
                          fill
                          sizes="100vw"
                          className={cn("object-cover", slide.imageClassName)}
                        />
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px] font-medium text-navy-800 drop-shadow-[0_1px_3px_rgba(255,255,255,0.75)] lg:mt-6 xl:gap-x-0">
                        {slide.trust.map((item, itemIndex) => {
                          const TrustIcon = trustIcons[itemIndex];
                          return (
                            <div
                              key={item}
                              className={cn(
                                "flex items-center gap-2",
                                itemIndex > 0 &&
                                  "xl:ml-5 xl:border-l xl:border-slate-300/80 xl:pl-5",
                              )}
                            >
                              <TrustIcon
                                className="h-4.5 w-4.5 shrink-0 text-accent-600"
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-7 grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft sm:grid-cols-4 lg:mt-6">
                        {proofStats.map((stat, statIndex) => {
                          const StatIcon = stat.icon;
                          return (
                            <div
                              key={stat.label}
                              className={cn(
                                "flex min-w-0 items-center gap-2 px-2.5 py-3.5 sm:px-3",
                                statIndex > 1 && "border-t border-slate-200/80 sm:border-t-0",
                                statIndex % 2 === 1 &&
                                  "border-l border-slate-200/80 sm:border-l-0",
                                statIndex > 0 &&
                                  "sm:border-l sm:border-slate-200/80",
                              )}
                            >
                              <StatIcon
                                className="h-4.5 w-4.5 shrink-0 text-accent-600"
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                              <span className="min-w-0">
                                <span className="block text-[15.5px] leading-none font-bold text-navy-950">
                                  {stat.value}
                                </span>
                                <span className="mt-1 block text-[11px] leading-4 font-medium text-slate-500 xl:whitespace-nowrap">
                                  {stat.label}
                                </span>
                              </span>
                            </div>
                          );
                        })}
                      </div>

                    </div>

                    <div className="relative hidden h-full flex-col justify-end self-stretch pb-5 lg:flex">
                      <div className="grid w-full max-w-[31rem] translate-x-4 grid-cols-4 gap-2.5 self-end">
                        {solutionTypes.map(
                          ({ label, detail, icon: SolutionIcon }) => (
                            <div
                              key={label}
                              className="group relative overflow-hidden rounded-xl border border-white/85 bg-white px-2.5 py-3 text-center shadow-[0_18px_34px_-18px_rgba(17,31,61,0.45)] transition duration-300 ease-out hover:-translate-y-1 hover:border-accent-200 hover:shadow-[0_22px_40px_-18px_rgba(17,31,61,0.55)]"
                            >
                              <span
                                className="absolute inset-x-4 top-0 h-0.5 rounded-b-full bg-accent-600"
                                aria-hidden="true"
                              />
                              <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-navy-800 transition duration-300 ease-out group-hover:bg-accent-600 group-hover:text-white">
                                <SolutionIcon
                                  className="h-4.5 w-4.5"
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="mt-2 block text-[9px] leading-3.5 font-bold tracking-[0.04em] text-navy-950 uppercase">
                                {label}
                              </span>
                              <span className="mt-0.5 block text-[8.5px] leading-3.5 font-medium text-slate-500">
                                {detail}
                              </span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          );
        })}
      </Swiper>

    </section>
  );
}
