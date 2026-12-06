import Image from "next/image";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { aboutAchievements, contact } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 md:scroll-mt-36 lg:py-28"
    >
      <div
        className="absolute top-24 -left-32 -z-10 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <Reveal className="relative">
            <div
              className="absolute -top-4 -left-4 h-28 w-28 rounded-2xl border border-brand-200/70 bg-brand-50 bg-dots-soft"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-soft ring-1 ring-slate-900/5">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/about-office.png"
                  alt="ZOOM TECHNOLOGIES office facade in Chhatrapati Sambhajinagar"
                  fill
                  sizes="(min-width: 1280px) 640px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent" />
              </div>
              <span className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-[12.5px] font-semibold text-navy-800 shadow-sm ring-1 ring-white/60 backdrop-blur">
                <MapPin
                  className="h-4 w-4 text-brand-600"
                  aria-hidden="true"
                />
                Chhatrapati Sambhajinagar
              </span>
            </div>

            <div className="absolute -right-2 -bottom-6 sm:right-6">
              <div className="flex items-center gap-3.5 rounded-2xl bg-navy-950 px-5 py-4 text-white shadow-[0_2px_4px_rgba(7,26,51,0.08),0_30px_60px_-28px_rgba(7,26,51,0.75)] ring-1 ring-white/10">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                  <ShieldCheck
                    className="h-5.5 w-5.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="font-display text-xl leading-none font-bold">
                    5+ Years
                  </p>
                  <p className="mt-2 text-[12px] font-semibold tracking-[0.14em] text-white/65 uppercase">
                    Of trusted service
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <Eyebrow>About Us</Eyebrow>
            <h2
              id="about-heading"
              className="mt-5 text-[2rem] leading-[1.1] font-bold text-navy-900 sm:text-[2.4rem] lg:text-[2.75rem]"
            >
              Your trusted{" "}
              <span className="text-brand-600">security &amp; surveillance</span>{" "}
              partner
            </h2>
            <p className="mt-6 text-[16px] leading-8 text-slate-600">
              <strong className="font-semibold text-navy-900">
                ZOOM TECHNOLOGIES
              </strong>{" "}
              is a trusted security and surveillance solutions provider based in
              Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. We design,
              supply, install and maintain advanced CCTV, access control,
              networking and fire security systems for homes, businesses,
              industries and institutions.
            </p>
            <p className="mt-4 text-[16px] leading-8 text-slate-600">
              We work with authorized brands and proven processes to deliver
              reliable, scalable and cost-effective protection — backed by
              responsive AMC and after-sales support.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutAchievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 shadow-[0_1px_2px_rgba(7,26,51,0.03)] transition duration-300 ease-out hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-card"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-200">
                    <Icon
                      name={achievement.icon}
                      className="h-5 w-5"
                    />
                  </span>
                  <div>
                    <p className="text-[15px] leading-6 font-semibold text-navy-900">
                      {achievement.title}
                    </p>
                    <p className="mt-1 text-[14px] leading-6 text-slate-600">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <CtaLink href={contact.phone.href}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                Talk to our team
              </CtaLink>
              <CtaLink href="/services" variant="secondary">
                Explore our services
              </CtaLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
