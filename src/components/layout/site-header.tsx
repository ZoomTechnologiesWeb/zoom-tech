"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { contact, navLinks, quoteUrl, services } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden border-b border-white/10 bg-navy-950 text-white/75 md:block">
        <div className="container-x flex h-11 items-center justify-between gap-8 text-[13.5px]">
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 transition hover:text-white xl:flex"
          >
            <MapPin className="h-4 w-4 text-brand-400" aria-hidden="true" />
            Chhatrapati Sambhajinagar (Aurangabad), Maharashtra
          </a>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Mail className="h-4 w-4 text-brand-400" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <span className="hidden h-4 w-px bg-white/20 sm:block" />
            <a
              href={contact.phone.href}
              className="flex items-center gap-2 transition hover:text-white"
            >
              <Phone className="h-4 w-4 text-brand-400" aria-hidden="true" />
              {contact.phone.display}
            </a>
            <span className="hidden h-4 w-px bg-white/20 2xl:block" />
            <a
              href={contact.office.href}
              className="hidden items-center gap-2 transition hover:text-white 2xl:flex"
            >
              <Phone className="h-4 w-4 text-brand-400" aria-hidden="true" />
              {contact.office.display}
              <span className="text-white/55">(Office)</span>
            </a>
            <SocialLinks
              className="hidden sm:flex"
              itemClassName="rounded-lg"
            />
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b border-slate-200 bg-white/95 backdrop-blur-xl transition-shadow duration-300",
          scrolled && "shadow-[0_2px_4px_rgba(7,26,51,0.03),0_18px_40px_-28px_rgba(7,26,51,0.35)]",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4 md:h-20">
          <Link
            href="/"
            className="shrink-0"
            aria-label="ZOOM TECHNOLOGIES — go to home"
            onClick={closeMobile}
          >
            <Image
              src="/images/logo.png"
              alt="ZOOM TECHNOLOGIES"
              width={2169}
              height={725}
              priority
              sizes="(min-width: 768px) 150px, 120px"
              className="h-10 w-auto md:h-11"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="group relative">
                  <a
                    href={link.href}
                    className={cn(
                      "group/nav flex items-center gap-1.5 rounded-full px-3 py-2.5 text-[14px] font-medium transition-colors duration-300 ease-out xl:px-3.5",
                      "text-slate-700 hover:text-brand-700",
                      isActive(link.href) && "text-brand-700",
                    )}
                  >
                    <span className="relative">
                      {link.label}
                      <span
                        className={cn(
                          "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brand-600 transition-transform duration-300 ease-out group-hover/nav:scale-x-100",
                          isActive(link.href) && "scale-x-100",
                        )}
                        aria-hidden="true"
                      />
                    </span>
                    <ChevronDown
                      className="h-4 w-4 opacity-60 transition duration-300 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  </a>
                  <div className="invisible absolute top-full left-1/2 w-[42rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-[0_2px_4px_rgba(7,26,51,0.04),0_28px_60px_-24px_rgba(7,26,51,0.3)]">
                      <div className="flex items-center justify-between gap-5 border-b border-slate-200 bg-ice/70 px-6 py-4">
                        <div>
                          <p className="font-display text-[15px] font-semibold text-navy-900">
                            Security & Technology Services
                          </p>
                          <p className="mt-1 text-[13.5px] text-slate-600">
                            Complete solutions under one roof
                          </p>
                        </div>
                        <a
                          href="/services"
                          className="inline-flex items-center text-[14px] font-semibold text-brand-700 hover:text-brand-800"
                        >
                          View all
                        </a>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 p-3.5">
                        {services.map((service) => (
                          <a
                            key={service.slug}
                            href={`/services#service-${service.slug}`}
                            className="group/item flex items-start gap-3 rounded-xl px-3.5 py-3 text-[14.5px] leading-snug text-slate-600 transition hover:bg-brand-50 hover:text-brand-800"
                          >
                            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[12px] font-semibold text-slate-500 transition group-hover/item:bg-brand-600 group-hover/item:text-white">
                              {String(
                                services.indexOf(service) + 1,
                              ).padStart(2, "0")}
                            </span>
                            <span>{service.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "group/nav rounded-full px-3 py-2.5 text-[14px] font-medium transition-colors duration-300 ease-out xl:px-3.5",
                    "text-slate-700 hover:text-brand-700",
                    isActive(link.href) && "text-brand-700",
                  )}
                >
                  <span className="relative">
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brand-600 transition-transform duration-300 ease-out group-hover/nav:scale-x-100",
                        isActive(link.href) && "scale-x-100",
                      )}
                      aria-hidden="true"
                    />
                  </span>
                </a>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={contact.phone.href}
              aria-label={`Call ZOOM TECHNOLOGIES at ${contact.phone.display}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-navy-800 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 sm:hidden"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-5 py-3 text-[14px] font-semibold whitespace-nowrap text-white shadow-glow transition duration-300 hover:-translate-y-0.5 hover:from-brand-700 hover:to-brand-600 sm:inline-flex"
            >
              Get a Quote
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <>
          <div
            className="fixed inset-0 top-[73px] z-0 bg-navy-950/40 backdrop-blur-[2px] md:top-[126px] lg:hidden"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-73px)] overflow-y-auto border-b border-slate-200 bg-white shadow-[0_2px_4px_rgba(7,26,51,0.04),0_32px_60px_-24px_rgba(7,26,51,0.35)] md:max-h-[calc(100dvh-126px)] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-x flex flex-col gap-1 pt-5 pb-6"
            >
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((open) => !open)}
                      className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-[16.5px] font-medium text-navy-900 transition hover:bg-brand-50"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-slate-400 transition duration-300",
                          mobileServicesOpen && "rotate-180 text-brand-600",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileServicesOpen ? (
                      <div className="mt-1 mb-2 ml-2 flex flex-col border-l border-brand-100 pl-3">
                        {services.map((service) => (
                          <a
                            key={service.slug}
                            href={`/services#service-${service.slug}`}
                            onClick={closeMobile}
                            className="rounded-lg px-3 py-2.5 text-[14.5px] leading-snug text-slate-600 transition hover:bg-brand-50 hover:text-brand-700"
                          >
                            {service.title}
                          </a>
                        ))}
                        <a
                          href="/services"
                          onClick={closeMobile}
                          className="mt-1 inline-flex rounded-lg px-3 py-2.5 text-[14px] font-semibold text-brand-700"
                        >
                          View all services
                        </a>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    className={cn(
                      "rounded-xl px-4 py-3.5 text-[16.5px] font-medium transition hover:bg-brand-50 hover:text-brand-700",
                      isActive(link.href)
                        ? "text-brand-700"
                        : "text-navy-900",
                    )}
                  >
                    {link.label}
                  </a>
                ),
              )}

              <div className="mt-3 flex flex-col gap-4 border-t border-slate-200 pt-5">
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-3.5 text-[15px] font-semibold text-white shadow-glow"
                >
                  Get a Quote
                </a>
                <div className="flex items-center justify-between gap-4 px-1">
                  <a
                    href={contact.phone.href}
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-navy-900"
                  >
                    <Phone
                      className="h-4.5 w-4.5 text-brand-600"
                      aria-hidden="true"
                    />
                    {contact.phone.display}
                  </a>
                  <SocialLinks size="sm" variant="plain" />
                </div>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 px-1 pb-2 text-[14px] leading-6 text-slate-600"
                >
                  <MapPin
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-600"
                    aria-hidden="true"
                  />
                  {contact.address.short}
                </a>
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
