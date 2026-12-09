"use client";

import { CheckCircle2, Quote, Star } from "lucide-react";
import { Keyboard, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/lib/site";

function Stars() {
  return (
    <div
      className="flex items-center gap-1 text-accent-600"
      aria-label="Rated 5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-28 overflow-hidden bg-mist py-8 md:scroll-mt-40 lg:py-12"
    >
      <div className="container-x">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              title={
                <>
                  Customer <span className="text-accent-600">Testimonials</span>
                </>
              }
              description="Real feedback from clients who trust ZOOM TECHNOLOGIES with the systems that protect their people, property and operations."
              titleClassName="max-w-2xl"
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <Stars />
              <span className="text-[13px] font-semibold text-navy-950">
                5.0 client rating
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <Swiper
            modules={[Keyboard, Pagination]}
            keyboard={{ enabled: true }}
            slidesPerView={1.08}
            spaceBetween={16}
            breakpoints={{
              640: { slidesPerView: 1.65, spaceBetween: 18 },
              1024: { slidesPerView: 3, spaceBetween: 20 },
            }}
            pagination={{ clickable: true }}
            className="testimonials-swiper mt-8 !pb-10 lg:mt-9"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.name} className="!flex !h-auto">
                <figure className="group flex h-full flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <Stars />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-100 bg-accent-50 px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] text-accent-700 uppercase">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified client
                    </span>
                  </div>
                  <div className="mt-5 flex min-h-0 flex-1 items-start gap-3">
                    <Quote
                      className="mt-0.5 h-7 w-7 shrink-0 text-accent-200"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    <blockquote className="font-display text-[1.1rem] leading-7 font-semibold text-navy-950">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-950 text-[12px] font-bold text-white">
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
                    <span className="ml-auto text-[12px] font-bold text-accent-700">
                      5.0 / 5
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
