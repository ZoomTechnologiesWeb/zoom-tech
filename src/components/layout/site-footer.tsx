import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, PhoneCall } from "lucide-react";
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
      className="group inline-flex items-start text-[13.5px] leading-6 text-white/60 transition duration-200 hover:text-white"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent-400 transition-transform duration-300 group-hover:scale-x-100" />
      </span>
    </a>
  );
}

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
      {children}
    </h3>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/60">
      <div className="h-[3px] bg-accent-600" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/3 h-80 w-80 rounded-full bg-accent-600/[0.07]"
        aria-hidden="true"
      />

      <div className="container-x relative py-14 lg:py-18">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.4fr_0.65fr_1fr_0.85fr_1.1fr] xl:gap-8">
          <div>
            <Link href="/" aria-label="ZOOM TECHNOLOGIES — back to home">
              <span className="inline-flex rounded-lg bg-white px-3 py-2">
                <Image
                  src="/images/logo.png"
                  alt="ZOOM TECHNOLOGIES"
                  width={2169}
                  height={725}
                  sizes="180px"
                  className="h-8 w-auto"
                />
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[13.5px] leading-7 text-white/60">
              Complete security, surveillance and networking solutions for
              homes, businesses and institutions — delivered with genuine
              products and dependable support.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["CCTV", "Access Control", "Networking"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-white/55 uppercase"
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
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent-300 transition hover:text-white"
                >
                  View all services
                </Link>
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
                  className="group flex items-start gap-3 text-[13.5px] leading-6 text-white/70 transition hover:text-white"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-white/40 uppercase">
                      Sales &amp; Enquiries
                    </span>
                    {contact.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.office.href}
                  className="group flex items-start gap-3 text-[13.5px] leading-6 text-white/70 transition hover:text-white"
                >
                  <PhoneCall
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-white/40 uppercase">
                      Office / WhatsApp
                    </span>
                    {contact.office.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-3 text-[13.5px] leading-6 text-white/70 transition hover:text-white"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span className="break-all">
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-white/40 uppercase">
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
                  className="group flex items-start gap-3 text-[13px] leading-6 text-white/60 transition hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-white/40 uppercase">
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

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-5 text-[12.5px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ZOOM TECHNOLOGIES. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent-500" aria-hidden="true" />
              Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001
            </span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-medium text-white/55 transition hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
