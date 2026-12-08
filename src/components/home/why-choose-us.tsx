import { ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { consultationUrl, whyChooseUs } from "@/lib/site";

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative scroll-mt-28 overflow-hidden bg-white py-8 md:scroll-mt-40 lg:py-12"
    >
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 xl:gap-20">
          <Reveal className="self-start lg:sticky lg:top-28">
            <h2
              id="why-us-heading"
              className="text-[2rem] leading-[1.08] font-bold text-navy-950 sm:text-[2.4rem] lg:text-[2.75rem]"
            >
              Why choose{" "}
              <span className="text-accent-600">ZOOM TECHNOLOGIES?</span>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-7 text-slate-600">
              One accountable partner for planning, products, installation and
              long-term support — with the experience to get it right the first
              time.
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-navy-200 pt-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-50 text-accent-700">
                <ShieldCheck
                  className="h-5.5 w-5.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
              <div>
                <p className="font-display text-[15px] font-bold text-navy-950">
                  End-to-end security expertise
                </p>
                <p className="mt-1 text-[13.5px] leading-6 text-slate-500">
                  Survey · Supply · Install · Support
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {whyChooseUs.map((feature, index) => (
              <Reveal key={feature.title} delay={(index % 2) * 60}>
                <article className="group border-t border-navy-200/80 pt-5 transition hover:border-accent-500">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-accent-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white">
                    <Icon
                      name={feature.icon}
                      className="h-4.5 w-4.5"
                      strokeWidth={1.9}
                    />
                  </span>
                  <h3 className="mt-4 font-display text-[17px] leading-snug font-bold text-navy-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-slate-500">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="relative mt-10 flex flex-col gap-6 overflow-hidden rounded-xl border border-accent-100 bg-accent-50 px-7 py-7 text-navy-950 shadow-card sm:flex-row sm:items-center sm:justify-between lg:px-10 lg:py-8">
            <div
              className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-white/70"
              aria-hidden="true"
            />
            <p className="relative max-w-2xl font-display text-xl leading-snug font-bold text-navy-950 sm:text-[1.4rem]">
              Not sure what your premises needs? Let&apos;s plan it together.
            </p>
            <CtaLink
              href={consultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="relative shrink-0"
            >
              Book a Free Consultation
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
