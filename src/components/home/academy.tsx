import Image from "next/image";
import { ArrowRight, CheckCircle2, GraduationCap, Phone } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import {
  contact,
  trainingEnquiryUrl,
  trainingHighlights,
} from "@/lib/site";

export function Academy() {
  return (
    <section
      id="academy"
      aria-labelledby="academy-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-navy-950 py-20 text-white md:scroll-mt-40 lg:py-28"
    >
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-accent-600/10"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <Reveal>
              <h2
                id="academy-heading"
                className="text-[2rem] leading-[1.08] font-bold text-white sm:text-[2.5rem] lg:text-[2.9rem]"
              >
                Build real-world skills in{" "}
                <span className="text-accent-300">security technology</span>
              </h2>
              <p className="mt-5 max-w-2xl text-[16px] leading-8 text-white/70">
                The ZOOM TECHNOLOGIES Security Technology Training &amp; Skill
                Development Academy equips students, technicians and teams with
                practical, job-oriented knowledge of modern security systems —
                taught by industry professionals.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {trainingHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-[14.5px] leading-6 text-white/80"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-accent-400"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <CtaLink
                  href={trainingEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                  Enquire for Training
                </CtaLink>
                <a
                  href={contact.phone.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-white transition duration-300 hover:border-white/60 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call the Academy
                </a>
              </div>
              <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium tracking-[0.02em] text-white/50">
                <span>Practical sessions</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>Real equipment</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>Expert mentors</span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <div
              className="absolute -right-3 -bottom-3 hidden h-28 w-28 bg-accent-600 sm:block lg:-right-5 lg:-bottom-5"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl bg-navy-900 shadow-soft">
              <div className="relative aspect-[4/3] lg:aspect-[5/4]">
                <Image
                  src="/images/training.png"
                  alt="Security technology trainer explaining CCTV monitoring to students in a practical training session"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-[72%_center]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4">
                  <span className="text-[12px] font-semibold tracking-[0.14em] text-white/85 uppercase">
                    Training &amp; Skill Development
                  </span>
                  <a
                    href="/training-academy"
                    aria-label="Learn more about the training academy"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-950 transition hover:bg-accent-600 hover:text-white"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
