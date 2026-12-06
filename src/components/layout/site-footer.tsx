import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  PhoneCall,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import {
  academyLinks,
  contact,
  footerServices,
  navLinks,
} from "@/lib/site";

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group inline-flex items-start text-[14px] leading-6 text-white/65 transition duration-200 hover:text-white"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-brand-400 transition-transform duration-300 group-hover:scale-x-100" />
      </span>
    </a>
  );
}

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[12.5px] font-semibold tracking-[0.16em] text-white uppercase">
      {children}
    </h3>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/65">
      <div
        className="h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-brand-700/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.35fr_0.65fr_1fr_0.85fr_1.05fr] xl:gap-8">
          <div>
            <Link href="/" aria-label="ZOOM TECHNOLOGIES — back to home">
              <span className="inline-flex rounded-xl bg-white px-3 py-2.5 shadow-sm">
                <Image
                  src="/images/logo.png"
                  alt="ZOOM TECHNOLOGIES"
                  width={2169}
                  height={725}
                  sizes="190px"
                  className="h-9 w-auto"
                />
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-7 text-white/65">
              {`${"Complete security, surveillance and networking solutions for homes, businesses and institutions — delivered with genuine products and dependable support."}`}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["CCTV", "Access Control", "Networking"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1.5 text-[14px] font-medium tracking-[0.04em] text-white/65 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <SocialLinks size="sm" className="mt-6" />
          </div>

          <div>
            <ColumnHeading>Quick Links</ColumnHeading>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Our Services</ColumnHeading>
            <ul className="mt-5 flex flex-col gap-3">
              {footerServices.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <FooterLink href={`/services#service-${service.slug}`}>
                    {service.title}
                  </FooterLink>
                </li>
              ))}
              <li>
                <a
                  href="/services"
                  className="inline-flex text-[14px] font-semibold text-brand-400 transition hover:text-brand-300"
                >
                  View all services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ColumnHeading>Training Academy</ColumnHeading>
            <ul className="mt-5 flex flex-col gap-3">
              {academyLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink
                    href={link.href}
                    external={link.href.startsWith("http")}
                  >
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Connect With Us</ColumnHeading>
            <ul className="mt-5 flex flex-col gap-4">
              <li>
                <a
                  href={contact.phone.href}
                  className="group flex items-start gap-3 text-[14.5px] leading-6 text-white/75 transition hover:text-white"
                >
                  <Phone
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[12px] font-medium tracking-[0.1em] text-white/55 uppercase">
                      Sales &amp; Enquiries
                    </span>
                    {contact.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.office.href}
                  className="group flex items-start gap-3 text-[14.5px] leading-6 text-white/75 transition hover:text-white"
                >
                  <PhoneCall
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[12px] font-medium tracking-[0.1em] text-white/55 uppercase">
                      Office / WhatsApp
                    </span>
                    {contact.office.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-3 text-[14.5px] leading-6 text-white/75 transition hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[12px] font-medium tracking-[0.1em] text-white/55 uppercase">
                      Email
                    </span>
                    {contact.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-[14.5px] leading-6 text-white/75 transition hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[12px] font-medium tracking-[0.1em] text-white/55 uppercase">
                      Office
                    </span>
                    {contact.address.full}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container-x flex flex-col gap-3 py-6 text-[13.5px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© 2026 ZOOM TECHNOLOGIES. All rights reserved.</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-500" aria-hidden="true" />
              Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001
            </span>
            <Link
              href="/"
              className="inline-flex font-medium text-white/60 transition hover:text-white"
            >
              Back to top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
