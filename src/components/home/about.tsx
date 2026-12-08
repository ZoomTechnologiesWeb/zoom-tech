import Image from "next/image";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { aboutAchievements, contact } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-28 overflow-hidden bg-white py-8 md:scroll-mt-40 lg:py-12"
    >
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <Reveal className="relative">
            <div
              className="absolute -top-4 -left-3 hidden h-24 w-24 bg-accent-600 sm:block lg:-top-5 lg:-left-5"
              aria-hidden="true"
            />
            <div className="group relative overflow-hidden rounded-xl bg-navy-100 shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/about-office.png"
                  alt="ZOOM TECHNOLOGIES office facade in Chhatrapati Sambhajinagar"
                  fill
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[11.5px] font-semibold tracking-[0.08em] text-navy-950 uppercase shadow-sm">
                  <MapPin
                    className="h-3.5 w-3.5 text-accent-600"
                    aria-hidden="true"
                  />
                  City Chowk, Chhatrapati Sambhajinagar
                </span>
              </div>
            </div>

            <div className="relative z-10 mx-4 -mt-10 rounded-lg border border-accent-200 bg-white p-5 text-navy-950 shadow-card-hover sm:absolute sm:right-5 sm:-bottom-8 sm:mx-0 sm:max-w-[17rem] sm:p-5">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                  <ShieldCheck
                    className="h-5.5 w-5.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="font-display text-[1.5rem] leading-none font-extrabold text-navy-950">
                    5+ Years
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                    Of trusted service
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:pb-6">
            <h2
              id="about-heading"
              className="text-[2rem] leading-[1.08] font-bold text-navy-950 sm:text-[2.4rem] lg:text-[2.75rem]"
            >
              Your trusted{" "}
              <span className="text-accent-600">security &amp; surveillance</span>{" "}
              partner
            </h2>
            <p className="mt-6 text-[16px] leading-8 text-slate-600">
              <strong className="font-semibold text-navy-950">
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

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {aboutAchievements.map((achievement, index) => (
                <Reveal key={achievement.title} delay={index * 60}>
                  <div className="group h-auto border-t border-slate-200 pt-4 transition duration-300 hover:border-accent-300">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-navy-50 text-navy-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white">
                        <Icon
                          name={achievement.icon}
                          className="h-4 w-4"
                          strokeWidth={1.9}
                        />
                      </span>
                      <p className="text-[14.5px] leading-6 font-semibold text-navy-950">
                        {achievement.title}
                      </p>
                    </div>
                    <p className="mt-2 pl-[2.625rem] text-[13.5px] leading-6 text-slate-500">
                      {achievement.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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
