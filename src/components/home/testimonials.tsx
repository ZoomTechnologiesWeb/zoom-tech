import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-white to-[#eff5ff] py-24 md:scroll-mt-36 lg:py-28"
    >
      <div
        className="absolute top-1/2 -left-24 -z-0 h-64 w-64 rounded-full bg-brand-100/60 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Testimonials"
              title={
                <>
                  What our <span className="text-brand-600">clients say</span>
                </>
              }
              description="Trusted by businesses, institutions and homeowners for dependable security systems and responsive support."
              titleClassName="max-w-xl"
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-wrap items-center gap-2.5">
              {["Businesses", "Institutions", "Homeowners"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-[14.5px] font-medium text-slate-600 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 60} className="h-full">
              <figure className="card-surface card-interactive group relative flex h-full flex-col overflow-hidden p-6 lg:p-7">
                <Quote
                  className="absolute top-6 right-6 h-9 w-9 text-brand-50 transition duration-300 group-hover:text-brand-100"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div
                  className="flex items-center gap-1 text-amber-400"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="relative mt-5 text-[15.5px] leading-7 text-slate-600">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5 border-t border-slate-200 pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-[13px] font-semibold text-white shadow-sm">
                    {testimonial.initials}
                  </span>
                  <div>
                    <p className="font-display text-[14.5px] font-semibold text-navy-900">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-[14px] leading-6 text-slate-600">
                      {testimonial.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
