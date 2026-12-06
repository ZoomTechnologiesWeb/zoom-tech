import Image from "next/image";
import { CtaLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  services,
  trainingEnquiryUrl,
  whatsappUrl,
  type Service,
} from "@/lib/site";

const containServiceImages = new Set([
  "biometric-attendance-access-control",
  "fire-alarm-security-systems",
  "annual-maintenance-contracts",
  "security-system-repair-upgradation",
]);

function ServiceCard({ service }: { service: Service }) {
  const imageClassName = containServiceImages.has(service.slug)
    ? "object-contain p-3 sm:p-5"
    : "object-cover object-center";

  return (
    <article
      id={`service-${service.slug}`}
      className="card-surface card-interactive group relative flex h-full min-w-0 scroll-mt-24 flex-col overflow-hidden md:scroll-mt-36"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={service.image}
          alt={`${service.title} by ZOOM TECHNOLOGIES`}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
          className={`${imageClassName} transition-transform duration-300 ease-out group-hover:scale-[1.04]`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-brand-600 shadow-md ring-1 ring-white/70 backdrop-blur sm:top-3.5 sm:left-3.5 sm:h-10 sm:w-10 sm:rounded-xl">
          <Icon
            name={service.icon}
            className="h-4 w-4 sm:h-[19px] sm:w-[19px]"
            strokeWidth={1.9}
          />
        </span>
        <span className="absolute top-3.5 right-3.5 hidden h-8 w-8 items-center justify-center rounded-full bg-navy-950/35 text-[12px] font-semibold tracking-wider text-white/85 ring-1 ring-white/20 backdrop-blur sm:flex">
          {String(services.indexOf(service) + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-6 lg:p-7">
        <h3 className="font-display text-[14px] leading-[1.35] font-semibold text-navy-900 sm:text-[16.5px] lg:text-[17px]">
          {service.title}
        </h3>
        <p className="mt-2 text-[12px] leading-5 text-slate-600 sm:mt-2.5 sm:text-[14.5px] sm:leading-6">
          {service.description}
        </p>
        <a
          href={whatsappUrl(
            `Hi ZOOM TECHNOLOGIES, I'm interested in ${service.title}. Please share more details.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center pt-4 text-[12.5px] font-semibold text-brand-700 transition duration-300 ease-out group-hover:text-brand-800 sm:pt-5 sm:text-[14.5px]"
        >
          Enquire now
          <span className="sr-only"> about {service.title}</span>
        </a>
      </div>
    </article>
  );
}

function AcademyServiceCard({ service }: { service: Service }) {
  return (
    <article
      id={`service-${service.slug}`}
      className="group relative isolate mt-5 scroll-mt-24 overflow-hidden rounded-3xl border border-white/15 bg-navy-950 text-white shadow-soft md:scroll-mt-36"
    >
      <Image
        src="/images/training.png"
        alt="Instructor leading a practical CCTV security training session"
        fill
        sizes="100vw"
        className="object-cover object-[80%_center] opacity-75 transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#071a33_0%,rgba(7,26,51,0.96)_38%,rgba(7,26,51,0.72)_62%,rgba(7,26,51,0.15)_100%)]" />
      <div className="relative grid gap-7 p-7 sm:p-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-[12.5px] font-semibold tracking-[0.14em] text-white/85 uppercase backdrop-blur">
            <Icon
              name="graduation"
              className="h-4 w-4 text-sky-300"
            />
            Training Academy
          </span>
          <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-white sm:text-[1.75rem]">
            {service.title}
          </h3>
          <p className="mt-3 max-w-xl text-[15.5px] leading-7 text-white/75">
            {service.description} Learn installation, CCTV configuration,
            networking and access control from industry professionals.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <CtaLink href="/training-academy" variant="white" className="px-6 py-3">
            Explore the Academy
          </CtaLink>
          <a
            href={trainingEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-6 py-3 text-[15px] font-semibold text-white transition duration-300 ease-out hover:border-white/55 hover:bg-white/10"
          >
            Enquire for Training
          </a>
        </div>
      </div>
    </article>
  );
}

export function Services() {
  const standardServices = services.filter((service) => !service.featured);
  const academyService = services.find((service) => service.featured);

  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-white py-24 md:scroll-mt-36 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div
        className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-ice to-white"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Complete Security &amp;{" "}
                <span className="text-brand-600">Technology Services</span>
              </>
            }
            description="A comprehensive range of security, surveillance, access control and networking solutions under one roof."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {standardServices.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={(index % 4) * 50}
              className="h-full"
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        {academyService ? (
          <Reveal>
            <AcademyServiceCard service={academyService} />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
