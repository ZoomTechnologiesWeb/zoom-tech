import { CtaLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { consultationUrl, whyChooseUs } from "@/lib/site";

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#f6f9ff] py-24 md:scroll-mt-36 lg:py-28"
    >
      <div
        className="absolute inset-0 bg-dots-soft opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Why Choose Us"
              title={
                <>
                  Why choose{" "}
                  <span className="text-brand-600">ZOOM TECHNOLOGIES?</span>
                </>
              }
              description="One accountable partner for planning, products, installation and long-term support — with the experience to get it right the first time."
              titleClassName="max-w-2xl"
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="inline-flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/85 px-5 py-4 shadow-card backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-brand-100">
                <Icon name="shieldCheck" className="h-5.5 w-5.5" />
              </span>
              <div>
                <p className="font-display text-[15px] font-semibold text-navy-900">
                  End-to-end security expertise
                </p>
                <p className="mt-1 text-[14px] leading-6 text-slate-600">
                  Survey · Supply · Install · Support
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {whyChooseUs.map((feature, index) => (
            <Reveal key={feature.title} delay={(index % 3) * 55} className="h-full">
              <article className="card-surface card-interactive group relative h-full overflow-hidden p-6 lg:p-7">
                <span
                  className="pointer-events-none absolute -top-1 right-5 font-display text-[3.5rem] leading-none font-bold text-slate-100/90 transition duration-300 group-hover:text-brand-50"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100/70 text-brand-600 ring-1 ring-brand-100 transition duration-300 group-hover:from-brand-600 group-hover:to-brand-500 group-hover:text-white group-hover:ring-brand-500">
                  <Icon name={feature.icon} className="h-5.5 w-5.5" />
                </span>
                <h3 className="relative mt-5 font-display text-[18px] leading-snug font-semibold text-navy-900">
                  {feature.title}
                </h3>
                <p className="relative mt-2.5 text-[15px] leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="relative mt-12 flex flex-col gap-6 overflow-hidden rounded-3xl border border-white/10 bg-navy-950 px-7 py-7 text-white shadow-soft sm:flex-row sm:items-center sm:justify-between lg:px-10 lg:py-8">
            <div
              className="absolute -top-20 right-10 h-52 w-52 rounded-full bg-brand-600/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-400 via-brand-500 to-sky-400"
              aria-hidden="true"
            />
            <div>
              <p className="text-[12px] font-semibold tracking-[0.16em] text-brand-300 uppercase">
                Free site survey
              </p>
              <p className="mt-2.5 font-display text-xl leading-snug font-semibold text-white sm:text-[1.4rem]">
                Not sure what your premises needs? Let&apos;s plan it together.
              </p>
            </div>
            <CtaLink
              href={consultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="white"
              className="shrink-0"
            >
              Book a Free Consultation
            </CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
