import Image from "next/image";
import { CheckCircle2, GraduationCap, Phone } from "lucide-react";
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
      className="relative isolate scroll-mt-28 overflow-hidden bg-mist py-8 text-navy-950 md:scroll-mt-40 lg:py-12"
    >
      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
          <div>
            <Reveal>
              <h2
                id="academy-heading"
                className="text-[2rem] leading-[1.08] font-bold text-navy-950 sm:text-[2.5rem] lg:text-[2.9rem]"
              >
                Build real-world skills in{" "}
                <span className="text-accent-600">security technology</span>
              </h2>
              <p className="mt-5 max-w-2xl text-[16px] leading-8 text-slate-600">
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
                    className="flex items-start gap-2.5 text-[14.5px] leading-6 text-slate-700"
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
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-navy-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 hover:border-accent-200 hover:bg-accent-50"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call the Academy
                </a>
              </div>
              <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium tracking-[0.02em] text-slate-500">
                <span>Practical sessions</span>
                <span className="h-1 w-1 rounded-full bg-accent-300" />
                <span>Real equipment</span>
                <span className="h-1 w-1 rounded-full bg-accent-300" />
                <span>Expert mentors</span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="relative">
            <div
              className="absolute -right-3 -bottom-3 hidden h-28 w-28 bg-accent-600 sm:block lg:-right-5 lg:-bottom-5"
              aria-hidden="true"
            />
            <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
              <div className="relative aspect-[4/3] lg:aspect-[5/4]">
                <Image
                  src="/images/training.png"
                  alt="Security technology trainer explaining CCTV monitoring to students in a practical training session"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover object-[72%_center] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-4">
                  <span className="rounded-md bg-white px-3 py-2 text-[12px] font-semibold tracking-[0.14em] text-navy-950 uppercase shadow-sm">
                    Training &amp; Skill Development
                  </span>
                  <a
                    href="/training-academy"
                    aria-label="Learn more about the training academy"
                    className="inline-flex h-9 items-center justify-center rounded-full bg-white px-3.5 text-[11px] font-bold tracking-[0.08em] text-navy-950 uppercase shadow-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-600 hover:text-white"
                  >
                    Open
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
