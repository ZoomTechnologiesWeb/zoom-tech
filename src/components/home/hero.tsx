import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { consultationUrl, stats } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-white"
      aria-labelledby="hero-heading"
    >
      <div
        className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-gradient-to-b from-navy-50/80 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-14 xl:gap-20">
          <div className="max-w-[43rem]">
            <h1
              id="hero-heading"
              className="hero-in text-[clamp(2.65rem,5.4vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.04em] text-navy-950"
            >
              <span className="block">Next-Gen Security</span>
              <span className="block">
                &amp; <span className="text-accent-600">Surveillance</span>
              </span>
              <span className="block">Solutions</span>
            </h1>

            <p
              className="hero-in mt-6 max-w-[36rem] text-[16px] leading-8 text-slate-600 sm:mt-7 sm:text-[17px] sm:leading-9"
              style={{ animationDelay: "90ms" }}
            >
              End-to-end CCTV, access control, networking and security
              technology solutions for homes, businesses and institutions —
              designed, installed and supported by ZOOM TECHNOLOGIES in
              Chhatrapati Sambhajinagar.
            </p>

            <div
              className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "170ms" }}
            >
              <CtaLink
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a Free Consultation
              </CtaLink>
              <CtaLink href="/services" variant="secondary">
                Our Services
              </CtaLink>
            </div>

            <ul
              className="hero-in mt-8 flex flex-col gap-2.5 text-[14px] leading-6 font-medium text-slate-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6"
              style={{ animationDelay: "250ms" }}
            >
              {[
                "Authorized branded products",
                "Professional installation",
                "AMC & after-sales support",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-in relative" style={{ animationDelay: "150ms" }}>
            <div
              className="absolute -top-4 -right-3 hidden h-24 w-24 bg-accent-600 sm:block lg:-top-5 lg:-right-5 lg:h-28 lg:w-28"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-2xl bg-navy-950 shadow-soft">
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3]">
                <Image
                  src="/images/hero.png"
                  alt="Dome and bullet CCTV cameras installed on a modern building by ZOOM TECHNOLOGIES"
                  fill
                  priority
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-[70%_center]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent"
                  aria-hidden="true"
                />

                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-white/95 px-3 py-2 text-[11.5px] font-semibold tracking-[0.08em] text-navy-950 uppercase shadow-sm backdrop-blur">
                  <ShieldCheck
                    className="h-3.5 w-3.5 text-accent-600"
                    aria-hidden="true"
                  />
                  Authorized security partner
                </span>

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <p className="text-[12px] font-semibold tracking-[0.16em] text-white/80 uppercase">
                    CCTV · Access · Monitoring
                  </p>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white transition hover:text-accent-300"
                  >
                    View projects
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative z-10 mx-4 -mt-12 rounded-xl bg-white p-4 shadow-card-hover ring-1 ring-slate-900/[0.04] sm:mx-6 sm:p-5">
              <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4 sm:gap-x-0">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={
                      index > 0
                        ? "sm:border-l sm:border-slate-200 sm:pl-5"
                        : "sm:pl-1"
                    }
                  >
                    <p className="font-display text-[1.35rem] leading-none font-extrabold text-navy-950 sm:text-[1.5rem]">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[11.5px] leading-4 font-semibold tracking-[0.04em] text-slate-500 uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
