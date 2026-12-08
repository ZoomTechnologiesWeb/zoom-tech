import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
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
import { cn } from "@/lib/utils";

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

const moreServices = services.filter(
  (service) => !service.featured && !featuredSlugs.includes(service.slug),
);

const academyService = services.find((service) => service.featured);

function enquiryHref(service: Service) {
  return whatsappUrl(
    `Hi ZOOM TECHNOLOGIES, I'm interested in ${service.title}. Please share more details.`,
  );
}

function ImageServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <Link
      id={`service-${service.slug}`}
      href={enquiryHref(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${service.title} on WhatsApp`}
      className={cn(
        "group relative flex min-h-[21rem] flex-col justify-end overflow-hidden rounded-2xl bg-navy-950 p-6 text-white scroll-mt-28 md:scroll-mt-40 lg:p-7",
        className,
      )}
    >
      <Image
        src={service.image}
        alt={`${service.title} by ZOOM TECHNOLOGIES`}
        fill
        sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/45 to-navy-950/5"
        aria-hidden="true"
      />
      <span className="absolute top-5 left-5 flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-navy-900 shadow-sm">
        <Icon name={service.icon} className="h-5 w-5" strokeWidth={1.9} />
      </span>
      <span className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition duration-300 group-hover:border-white group-hover:bg-white group-hover:text-navy-950">
        <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <div className="relative">
        <h3 className="font-display text-[1.3rem] leading-snug font-bold text-white sm:text-[1.45rem]">
          {service.title}
        </h3>
        <p className="mt-2 max-w-[30rem] text-[14.5px] leading-6 text-white/75">
          {service.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent-300 transition group-hover:text-white">
          Enquire now
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

function ProductServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  return (
    <Link
      id={`service-${service.slug}`}
      href={enquiryHref(service)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Enquire about ${service.title} on WhatsApp`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 ease-out hover:-translate-y-1 hover:border-navy-200 hover:shadow-card-hover",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white p-5">
        <Image
          src={service.image}
          alt={`${service.title} by ZOOM TECHNOLOGIES`}
          fill
          sizes="(min-width: 1280px) 360px, (min-width: 768px) 33vw, 100vw"
          className="object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white">
          <Icon name={service.icon} className="h-4.5 w-4.5" strokeWidth={1.9} />
        </span>
      </div>
      <div className="flex flex-1 flex-col border-t border-slate-100 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[16px] leading-snug font-bold text-navy-950">
            {service.title}
          </h3>
          <ArrowUpRight
            className="mt-0.5 h-4.5 w-4.5 shrink-0 text-slate-300 transition duration-300 group-hover:text-accent-600"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 text-[13.5px] leading-6 text-slate-500">
          {service.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12.5px] font-semibold text-accent-700">
          Enquire now
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}

function AcademyServiceCard({ service }: { service: Service }) {
  return (
    <div
      id={`service-${service.slug}`}
      className="relative isolate mt-10 scroll-mt-28 overflow-hidden rounded-2xl bg-navy-950 text-white shadow-soft md:scroll-mt-40"
    >
      <Image
        src="/images/training.png"
        alt="Instructor leading a practical CCTV security training session"
        fill
        sizes="100vw"
        className="object-cover object-[82%_center] opacity-60"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,#05152b_0%,rgba(5,21,43,0.96)_42%,rgba(5,21,43,0.55)_72%,rgba(5,21,43,0.1)_100%)]"
        aria-hidden="true"
      />
      <div className="relative grid gap-7 p-7 sm:p-9 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-10">
        <div className="max-w-2xl">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-600 text-white">
            <GraduationCap className="h-5.5 w-5.5" aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-2xl leading-snug font-bold text-white sm:text-[1.75rem]">
            {service.title}
          </h3>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-white/75">
            {service.description} Learn installation, CCTV configuration,
            networking and access control from industry professionals.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <CtaLink href="/training-academy" variant="white">
            Explore the Academy
          </CtaLink>
          <a
            href={trainingEnquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/[0.04] px-6 py-3.5 text-[15px] font-semibold text-white transition duration-300 hover:border-white/60 hover:bg-white/10"
          >
            Enquire for Training
          </a>
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const [cctv, ipCamera, doorPhone, biometric, boomBarrier] = featuredServices;

  return (
    <section
      id="services"
      className="relative scroll-mt-28 overflow-hidden bg-white py-20 md:scroll-mt-40 lg:py-28"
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

        <div className="mt-10 grid gap-4 sm:gap-5 lg:mt-12 lg:grid-cols-12">
          {cctv ? (
            <Reveal className="lg:col-span-6">
              <ImageServiceCard
                service={cctv}
                className="h-full min-h-[23rem] lg:min-h-[25rem]"
              />
            </Reveal>
          ) : null}
          {ipCamera ? (
            <Reveal delay={60} className="lg:col-span-3">
              <ProductServiceCard service={ipCamera} />
            </Reveal>
          ) : null}
          {doorPhone ? (
            <Reveal delay={120} className="lg:col-span-3">
              <ProductServiceCard service={doorPhone} />
            </Reveal>
          ) : null}
          {biometric ? (
            <Reveal delay={60} className="lg:col-span-3">
              <ProductServiceCard service={biometric} />
            </Reveal>
          ) : null}
          {boomBarrier ? (
            <Reveal delay={120} className="lg:col-span-6">
              <ImageServiceCard
                service={boomBarrier}
                className="h-full min-h-[21rem]"
              />
            </Reveal>
          ) : null}
          <Reveal delay={180} className="lg:col-span-3">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-navy-950 p-6 text-white">
              <div
                className="pointer-events-none absolute -top-14 -right-14 h-40 w-40 rounded-full bg-accent-600/25"
                aria-hidden="true"
              />
              <div>
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-accent-300">
                  <ShieldCheck
                    className="h-5 w-5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 font-display text-xl leading-snug font-bold text-white">
                  Not sure which system fits your site?
                </h3>
                <p className="mt-2.5 text-[14px] leading-6 text-white/70">
                  Start with a free site survey. We&apos;ll recommend the right
                  mix of products for your premises and budget.
                </p>
              </div>
              <CtaLink
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="white"
                className="mt-6 w-full px-5 py-3 text-[14px]"
              >
                Book a free survey
              </CtaLink>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col gap-6 border-t border-slate-200 pt-9 lg:flex-row lg:items-start lg:justify-between">
            <h3 className="max-w-sm font-display text-[1.35rem] leading-tight font-bold text-navy-950">
              More security &amp; technology capabilities
            </h3>
            <p className="max-w-md text-[14.5px] leading-7 text-slate-500 lg:text-right">
              Installation is only part of the job. We also keep systems
              maintained, connected and ready for whatever comes next.
            </p>
          </div>
        </Reveal>

        <div className="mt-2 grid gap-x-10 sm:grid-cols-2">
          {moreServices.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 2) * 50}>
              <Link
                id={`service-${service.slug}`}
                href={enquiryHref(service)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${service.title} on WhatsApp`}
                className="group flex scroll-mt-28 items-start gap-4 border-b border-slate-200 py-5 transition hover:border-navy-300 md:scroll-mt-40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white">
                  <Icon name={service.icon} className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-[15.5px] leading-snug font-bold text-navy-950 transition group-hover:text-accent-700">
                      {service.title}
                    </span>
                    <ArrowUpRight
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition duration-300 group-hover:text-accent-600"
                      aria-hidden="true"
                    />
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
