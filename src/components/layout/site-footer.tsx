import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, PhoneCall } from "lucide-react";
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
      className="group inline-flex items-start text-[13.5px] leading-6 text-slate-600 transition duration-200 hover:text-accent-700"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-accent-600 transition-transform duration-300 group-hover:scale-x-100" />
      </span>
    </a>
  );
}

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[12px] font-semibold text-navy-700">
      {children}
    </h3>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white text-slate-600">
      <div className="h-[3px] bg-accent-600" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/3 h-80 w-80 rounded-full bg-accent-50"
        aria-hidden="true"
      />

      <div className="container-x relative py-8 lg:py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.4fr_0.65fr_1fr_0.85fr_1.1fr] xl:gap-8">
          <div>
            <Link href="/" aria-label="ZOOM TECHNOLOGIES — back to home">
              <span className="inline-flex rounded-lg bg-white px-3 py-2">
                <Image
                  src="/images/final_logo.png"
                  alt="ZOOM TECHNOLOGIES"
                  width={1774}
                  height={887}
                  sizes="240px"
                  className="h-24 w-auto"
                />
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[13.5px] leading-7 text-slate-600">
              Complete security, surveillance and networking solutions for
              homes, businesses and institutions — delivered with genuine
              products and dependable support.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["CCTV", "Access Control", "Networking"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-mist px-2.5 py-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-slate-600 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <SocialLinks variant="plain" size="sm" className="mt-6" />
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
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent-700 transition hover:text-accent-600"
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
                  className="group flex items-start gap-3 text-[13.5px] leading-6 text-slate-600 transition hover:text-accent-700"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                      Sales &amp; Enquiries
                    </span>
                    {contact.phone.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.office.href}
                  className="group flex items-start gap-3 text-[13.5px] leading-6 text-slate-600 transition hover:text-accent-700"
                >
                  <PhoneCall
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                      Office / WhatsApp
                    </span>
                    {contact.office.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-3 text-[13.5px] leading-6 text-slate-600 transition hover:text-accent-700"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span className="break-all">
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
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
                  className="group flex items-start gap-3 text-[13px] leading-6 text-slate-600 transition hover:text-accent-700"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10.5px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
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

      <div className="border-t border-slate-200">
        <div className="container-x flex flex-col gap-3 py-5 text-[12.5px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ZOOM TECHNOLOGIES. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-accent-500" aria-hidden="true" />
              Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001
            </span>
            <a
              href="#top"
              className="inline-flex items-center font-medium text-slate-600 transition hover:text-accent-700"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
