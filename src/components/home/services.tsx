import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ShieldCheck } from "lucide-react";
import { CtaLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  consultationUrl,
  services,
  trainingEnquiryUrl,
  whatsappUrl,
  type Service,
} from "@/lib/site";

const featuredSlugs = [
  "cctv-surveillance-installation",
  "ip-hd-camera-solutions",
  "video-door-phone-intercom",
  "biometric-attendance-access-control",
  "boom-barrier-automatic-gate",
];

const featuredServices = featuredSlugs
  .map((slug) => services.find((service) => service.slug === slug))
  .filter((service): service is Service => Boolean(service));

const serviceHighlights: Readonly<Record<string, readonly string[]>> = {
  "cctv-surveillance-installation": [
    "Camera placement for the areas that matter",
    "DVR/NVR recording setup",
    "Remote viewing configuration",
  ],
  "ip-hd-camera-solutions": [
    "Indoor and outdoor camera options",
    "Coverage planned around your site",
    "IP or HD camera selection",
  ],
  "video-door-phone-intercom": [
    "See visitors before answering",
    "Speak with visitors at the entrance",
    "Setup matched to your entryway",
  ],
  "biometric-attendance-access-control": [
    "Fingerprint, face or card recognition",
    "Staff attendance tracking",
    "Access control for selected doors",
  ],
  "boom-barrier-automatic-gate": [
    "Controlled vehicle entry and exit",
    "Automatic barrier operation",
    "Setup planned for your site",
  ],
};

const moreServices = services.filter(
  (service) => !service.featured && !featuredSlugs.includes(service.slug),
);

const academyService = services.find((service) => service.featured);

function HighlightList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 grid gap-2 border-t border-slate-100 pt-3 text-[12px] leading-5 text-slate-600 sm:mt-4 sm:gap-2.5 sm:pt-4 sm:text-[13px]">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function enquiryHref(service: Service) {
  return whatsappUrl(
    `Hi ZOOM TECHNOLOGIES, I'm interested in ${service.title}. Please share more details.`,
  );
}

function ImageServiceCard({ service }: { service: Service }) {
  return (
    <Link
      id={`service-${service.slug}`}
      href={enquiryHref(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${service.title} on WhatsApp`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition duration-300 ease-out hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover scroll-mt-28 md:scroll-mt-40"
    >
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-navy-50">
        <Image
          src={service.image}
          alt={`${service.title} by ZOOM TECHNOLOGIES`}
          fill
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy-900 shadow-sm sm:top-4 sm:left-4 sm:h-10 sm:w-10">
          <Icon
            name={service.icon}
            className="h-4.5 w-4.5 sm:h-5 sm:w-5"
            strokeWidth={1.9}
          />
        </span>
        <span className="absolute top-3 right-3 rounded-full border border-white bg-white px-2.5 py-1.5 text-[9px] font-bold tracking-[0.08em] text-navy-950 uppercase shadow-sm sm:top-4 sm:right-4 sm:px-3 sm:py-2 sm:text-[10px]">
          Details
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
        <h3 className="font-display text-[1.05rem] leading-snug font-bold text-navy-950 sm:text-[1.3rem] lg:text-[1.45rem]">
          {service.title}
        </h3>
        <p className="mt-2 max-w-[30rem] line-clamp-3 text-[13px] leading-5 text-slate-500 sm:text-[14.5px] sm:leading-6">
          {service.description}
        </p>
        <HighlightList items={serviceHighlights[service.slug] ?? []} />
        <span className="mt-auto inline-flex items-center pt-3 text-[12px] font-semibold text-accent-700 transition duration-300 group-hover:text-accent-600 sm:pt-4 sm:text-[13px]">
          Enquire now
        </span>
      </div>
    </Link>
  );
}

function ProductServiceCard({
  service,
}: {
  service: Service;
}) {
  return (
    <Link
      id={`service-${service.slug}`}
      href={enquiryHref(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${service.title} on WhatsApp`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 ease-out hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-white p-3 sm:p-4">
        <Image
          src={service.image}
          alt={`${service.title} by ZOOM TECHNOLOGIES`}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 33vw, 45vw"
          className="object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.06] sm:p-4"
        />
        <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white sm:top-4 sm:left-4 sm:h-9 sm:w-9">
          <Icon
            name={service.icon}
            className="h-4 w-4 sm:h-4.5 sm:w-4.5"
            strokeWidth={1.9}
          />
        </span>
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[13.5px] leading-snug font-bold text-navy-950 sm:text-[16px]">
            {service.title}
          </h3>
        </div>
        <p className="mt-1.5 line-clamp-3 text-[11.5px] leading-[1.15rem] text-slate-500 sm:mt-2 sm:text-[13.5px] sm:leading-6">
          {service.description}
        </p>
        <HighlightList items={serviceHighlights[service.slug] ?? []} />
        <span className="mt-auto inline-flex items-center pt-3 text-[11px] font-semibold text-accent-700 transition duration-300 group-hover:text-accent-600 sm:text-[12.5px]">
          Enquire now
        </span>
      </div>
    </Link>
  );
}

function AcademyServiceCard({ service }: { service: Service }) {
  return (
    <div
      id={`service-${service.slug}`}
      className="group relative isolate mt-8 grid scroll-mt-28 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition duration-300 ease-out hover:border-accent-200 hover:shadow-card-hover md:scroll-mt-40 lg:grid-cols-[1fr_0.78fr]"
    >
      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-9">
        <div className="max-w-2xl">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-600 text-white">
            <GraduationCap className="h-5.5 w-5.5" aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-2xl leading-snug font-bold text-navy-950 sm:text-[1.75rem]">
            {service.title}
          </h3>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-slate-600">
            {service.description} Learn installation, CCTV configuration,
            networking and access control from industry professionals.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <CtaLink href="/training-academy" variant="primary">
            Explore the Academy
          </CtaLink>
          <a
            href={trainingEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-navy-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 hover:border-accent-200 hover:bg-accent-50"
          >
            Enquire for Training
          </a>
        </div>
      </div>
      <div className="relative min-h-[15rem] overflow-hidden bg-navy-50">
        <Image
          src="/images/training.png"
          alt="Instructor leading a practical CCTV security training session"
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[82%_center] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

export function Services() {
  const [cctv, ipCamera, doorPhone, biometric, boomBarrier] = featuredServices;

  return (
    <section
      id="services"
      className="relative scroll-mt-28 overflow-hidden bg-mist py-10 md:scroll-mt-40 lg:py-14"
      aria-labelledby="services-heading"
    >
      <div className="container-x relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              align="left"
              title={
                <>
                  Complete Security &amp;{" "}
                  <span className="text-accent-600">Technology Services</span>
                </>
              }
              description="A comprehensive range of security, surveillance, access control and networking solutions under one roof."
              titleClassName="max-w-[46rem]"
            />
          </Reveal>
          <Reveal delay={80} className="shrink-0">
            <CtaLink href="/services" variant="secondary">
              Explore all services
            </CtaLink>
          </Reveal>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-7 lg:grid-cols-3">
          {cctv ? (
            <Reveal className="h-full">
              <ImageServiceCard service={cctv} />
            </Reveal>
          ) : null}
          {ipCamera ? (
            <Reveal delay={60} className="h-full">
              <ProductServiceCard service={ipCamera} />
            </Reveal>
          ) : null}
          {doorPhone ? (
            <Reveal delay={120} className="h-full">
              <ProductServiceCard service={doorPhone} />
            </Reveal>
          ) : null}
          {biometric ? (
            <Reveal delay={60} className="h-full">
              <ProductServiceCard service={biometric} />
            </Reveal>
          ) : null}
          <Reveal delay={100} className="h-full">
            <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition duration-300 ease-out hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover">
              <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-navy-50">
                <Image
                  src="/images/office-barrier-entrance.png"
                  alt="Commercial security site prepared for a site survey"
                  fill
                  sizes="(min-width: 1280px) 360px, (min-width: 768px) 33vw, 100vw"
                  className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-accent-700 shadow-sm sm:top-4 sm:left-4 sm:h-10 sm:w-10">
                  <ShieldCheck
                    className="h-4.5 w-4.5 sm:h-5 sm:w-5"
                    aria-hidden="true"
                  />
                </span>
                <span className="absolute top-3 right-3 rounded-full border border-white bg-white px-2.5 py-1.5 text-[9px] font-bold tracking-[0.08em] text-navy-950 uppercase shadow-sm sm:top-4 sm:right-4 sm:px-3 sm:py-2 sm:text-[10px]">
                  Free survey
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">
                <h3 className="font-display text-[1.05rem] leading-snug font-bold text-navy-950 sm:text-[1.3rem] lg:text-[1.45rem]">
                  Not sure which system fits your site?
                </h3>
                <p className="mt-2 max-w-[30rem] text-[13px] leading-5 text-slate-500 sm:text-[14.5px] sm:leading-6">
                  Start with a free site survey and get a right-sized recommendation.
                </p>
                <ul className="mt-3 grid gap-2 border-t border-slate-100 pt-3 text-[12px] leading-5 text-slate-600 sm:mt-4 sm:gap-2.5 sm:pt-4 sm:text-[13px]">
                  {[
                    "Discuss your site and security priorities",
                    "Review suitable camera and access options",
                    "Get clear next steps for your installation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <CtaLink
                  href={consultationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="mt-auto w-full px-4 py-2.5 text-[12.5px] sm:px-5 sm:py-3 sm:text-[14px]"
                >
                  Book a free survey
                </CtaLink>
              </div>
            </div>
          </Reveal>
          {boomBarrier ? (
            <Reveal delay={140} className="h-full">
              <ImageServiceCard service={boomBarrier} />
            </Reveal>
          ) : null}
        </div>

        <Reveal>
          <div className="mt-8 flex flex-col gap-6 border-t border-navy-200 pt-6 lg:flex-row lg:items-start lg:justify-between">
            <h3 className="max-w-sm font-display text-[1.35rem] leading-tight font-bold text-navy-950">
              More security &amp; technology capabilities
            </h3>
            <p className="max-w-md text-[14.5px] leading-7 text-slate-500 lg:text-right">
              Installation is only part of the job. We also keep systems
              maintained, connected and ready for whatever comes next.
            </p>
          </div>
        </Reveal>

        <div className="mt-1 grid gap-x-10 sm:grid-cols-2">
          {moreServices.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 2) * 50}>
              <Link
                id={`service-${service.slug}`}
                href={enquiryHref(service)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${service.title} on WhatsApp`}
                className="group flex scroll-mt-28 items-start gap-4 border-b border-slate-200 py-5 transition hover:border-accent-500 md:scroll-mt-40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white">
                  <Icon name={service.icon} className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-[15.5px] leading-snug font-bold text-navy-950 transition group-hover:text-accent-700">
                      {service.title}
                    </span>
                  </span>
                  <span className="mt-1 block text-[14px] leading-6 text-slate-500">
                    {service.description}
                  </span>
                </span>
              </Link>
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
