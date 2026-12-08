import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site";

function Stars({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div
      className={
        tone === "dark"
          ? "flex items-center gap-1 text-accent-400"
          : "flex items-center gap-1 text-accent-500"
      }
      aria-label="Rated 5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-28 overflow-hidden bg-mist py-20 md:scroll-mt-40 lg:py-28"
    >
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              title={
                <>
                  What our <span className="text-accent-600">clients say</span>
                </>
              }
              description="Trusted by businesses, institutions and homeowners for dependable security systems and responsive support."
              titleClassName="max-w-xl"
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-wrap items-center gap-2">
              {["Businesses", "Institutions", "Homeowners"].map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-navy-200 bg-white px-3.5 py-2 text-[13px] font-medium text-navy-800"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 sm:gap-5 lg:mt-12 lg:grid-cols-[1.12fr_0.88fr]">
          {featured ? (
            <Reveal>
              <figure className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-navy-950 p-7 text-white sm:p-9">
                <div
                  className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full bg-accent-600/15"
                  aria-hidden="true"
                />
                <Quote
                  className="h-9 w-9 text-accent-500"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <Stars tone="dark" />
                <blockquote className="relative mt-5 font-display text-[1.35rem] leading-[1.5] font-medium text-white sm:text-[1.55rem]">
                  &ldquo;{featured.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3.5 border-t border-white/15 pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[13px] font-semibold text-white">
                    {featured.initials}
                  </span>
                  <div>
                    <p className="font-display text-[14.5px] font-bold text-white">
                      {featured.name}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-white/60">
                      {featured.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ) : null}

          <div className="grid gap-4 sm:gap-5">
            {rest.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={80 + index * 60}>
                <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-card">
                  <Stars />
                  <blockquote className="mt-4 text-[15px] leading-7 text-slate-600">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-3 pt-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 text-[12px] font-semibold text-white">
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-bold text-navy-950">
                        {testimonial.name}
                      </p>
                      <p className="mt-0.5 text-[13px] text-slate-500">
                        {testimonial.role}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
