import Image from "next/image";
import {
  CalendarClock,
  CheckCircle2,
  Users,
  BadgeCheck,
  Cctv,
} from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { consultationUrl, stats } from "@/lib/site";

const statIcons = {
  cctv: Cctv,
  users: Users,
  badge: BadgeCheck,
  calendar: CalendarClock,
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ice"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 -z-10 hidden lg:block">
        <Image
          src="/images/hero.png"
          alt="Modern building protected by dome and bullet CCTV cameras installed by ZOOM TECHNOLOGIES"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center]"
        />
        <div className="absolute inset-0 hero-image-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/50 to-transparent" />
      </div>

      <div
        className="absolute inset-0 -z-10 bg-grid-soft opacity-60 [mask-image:linear-gradient(to_right,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full bg-brand-200/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative pb-16 pt-14 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:gap-16">
          <div className="max-w-[44rem]">
            <div className="hero-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/90 px-4 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-brand-700 uppercase shadow-sm backdrop-blur sm:tracking-[0.14em]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
                </span>
                Security • Surveillance • Access Control
              </span>
            </div>

            <h1
              id="hero-heading"
              className="hero-in mt-7 text-[clamp(2.3rem,4.7vw,3.55rem)] leading-[1.05] font-bold text-navy-950"
              style={{ animationDelay: "80ms" }}
            >
              Next-Gen Security &amp;{" "}
              <span className="block text-brand-700">
                Surveillance Solutions
              </span>
            </h1>

            <p
              className="hero-in mt-7 max-w-[38rem] text-[16px] leading-8 text-slate-600 sm:text-[17px] sm:leading-9"
              style={{ animationDelay: "160ms" }}
            >
              End-to-end CCTV, access control, networking and security
              technology solutions for homes, businesses and institutions —
              designed, installed and supported by ZOOM TECHNOLOGIES in
              Chhatrapati Sambhajinagar.
            </p>

            <div
              className="hero-in mt-9 flex flex-col gap-4 sm:flex-row sm:items-center"
              style={{ animationDelay: "240ms" }}
            >
              <CtaLink
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a Free Consultation
              </CtaLink>
              <CtaLink href="#services" variant="secondary">
                Our Services
              </CtaLink>
            </div>

            <ul
              className="hero-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] leading-6 font-medium text-slate-600"
              style={{ animationDelay: "320ms" }}
            >
              {[
                "Authorized branded products",
                "Professional installation",
                "AMC & after-sales support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4.5 w-4.5 text-brand-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="hero-in relative lg:hidden"
            style={{ animationDelay: "200ms" }}
          >
            <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/70 shadow-soft ring-1 ring-slate-900/5">
              <Image
                src="/images/hero.png"
                alt="Dome and bullet CCTV cameras installed on a modern building"
                fill
                priority
                sizes="(min-width: 640px) 640px, 100vw"
                className="object-cover object-[70%_center] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/90 px-3.5 py-2 text-[12px] font-semibold tracking-[0.12em] text-navy-900 uppercase backdrop-blur">
                  Advanced CCTV &amp; surveillance
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg">
                  <Cctv className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="hero-in relative mt-12 lg:mt-16"
          style={{ animationDelay: "380ms" }}
        >
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200/70 shadow-card sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const StatIcon = statIcons[stat.icon as keyof typeof statIcons];
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-start gap-3 bg-white px-5 py-6 sm:flex-row sm:items-center lg:px-8"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <StatIcon
                      className="h-5 w-5"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-2xl leading-none font-bold text-navy-950 sm:text-[1.7rem]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[14.5px] leading-5 font-medium text-slate-600">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
