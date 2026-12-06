import Image from "next/image";
import { CheckCircle2, GraduationCap, Phone } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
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
      className="relative isolate scroll-mt-24 overflow-hidden bg-navy-950 py-24 text-white md:scroll-mt-36 lg:py-28"
    >
      <Image
        src="/images/training.png"
        alt="Security technology trainer explaining CCTV monitoring to students in a practical training session"
        fill
        sizes="100vw"
        className="object-cover object-[78%_center] opacity-90"
      />
      <div
        className="absolute inset-0 bg-navy-950/85 lg:hidden"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,#071a33_0%,rgba(7,26,51,0.97)_36%,rgba(7,26,51,0.78)_58%,rgba(7,26,51,0.24)_82%,rgba(7,26,51,0.1)_100%)] lg:block"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-dots-soft opacity-[0.07]"
        aria-hidden="true"
      />

      <div className="container-x relative">
        <div className="max-w-[44rem]">
          <Reveal>
            <Eyebrow tone="dark">
              Training &amp; Skill Development Academy
            </Eyebrow>
            <h2
              id="academy-heading"
              className="mt-5 text-[2rem] leading-[1.1] font-bold text-white sm:text-[2.5rem] lg:text-[2.9rem]"
            >
              Build real-world skills in{" "}
                <span className="text-sky-300">
                security technology
              </span>
            </h2>
            <p className="mt-5 max-w-2xl text-[16.5px] leading-8 text-white/70">
              The ZOOM TECHNOLOGIES Security Technology Training &amp; Skill
              Development Academy equips students, technicians and teams with
              practical, job-oriented knowledge of modern security systems —
              taught by industry professionals.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {trainingHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[15px] leading-7 text-white/85"
                >
                  <CheckCircle2
                    className="mt-1 h-4.5 w-4.5 shrink-0 text-sky-300"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaLink
                href={trainingEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="white"
              >
                <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                Enquire for Training
              </CtaLink>
              <a
                href={contact.phone.href}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:border-white/55 hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call the Academy
              </a>
            </div>
            <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium tracking-[0.03em] text-white/60">
              <span>Practical sessions</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Real equipment</span>
              <span className="h-1 w-1 rounded-full bg-white/30" />
              <span>Expert mentors</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
