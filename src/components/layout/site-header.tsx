"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { Icon } from "@/components/ui/icon";
import { contact, navLinks, quoteUrl, services } from "@/lib/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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

  const navLinkClass = (href: string, extra?: string) =>
    cn(
      "group/nav relative rounded-md px-2.5 py-2 text-[13.5px] font-semibold tracking-[-0.01em] transition-colors duration-300 xl:px-3",
      isActive(href)
        ? "text-accent-700"
        : "text-slate-700 hover:text-navy-950",
      extra,
    );

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden border-b border-white/10 bg-navy-950 text-white/70 md:block">
        <div className="container-x flex h-10 items-center justify-between gap-8 text-[12.5px]">
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-2 transition hover:text-white"
          >
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-accent-400"
              aria-hidden="true"
            />
            <span className="truncate">{contact.address.short}</span>
          </a>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="hidden items-center gap-1.5 transition hover:text-white lg:flex"
            >
              <Mail
                className="h-3.5 w-3.5 text-accent-400"
                aria-hidden="true"
              />
              {contact.email}
            </a>
            <span className="hidden h-3.5 w-px bg-white/15 lg:block" />
            <a
              href={contact.phone.href}
              className="flex items-center gap-1.5 font-medium transition hover:text-white"
            >
              <Phone
                className="h-3.5 w-3.5 text-accent-400"
                aria-hidden="true"
              />
              {contact.phone.display}
            </a>
            <span className="hidden h-3.5 w-px bg-white/15 sm:block" />
            <SocialLinks
              size="xs"
              className="hidden gap-1 sm:flex"
              itemClassName="rounded-md"
            />
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b bg-white/95 backdrop-blur-xl transition-[border-color,box-shadow] duration-300",
          scrolled
            ? "border-transparent shadow-header"
            : "border-slate-200/80",
        )}
      >
        <div className="container-x flex h-[76px] items-center justify-between gap-4 lg:h-20">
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
              sizes="(min-width: 768px) 148px, 124px"
              className="h-9 w-auto md:h-10"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
          >
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="group relative">
                  <a
                    href={link.href}
                    aria-current={
                      isActive(link.href) ? "page" : undefined
                    }
                    className={navLinkClass(link.href, "inline-flex items-center gap-1")}
                  >
                    {link.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 opacity-50 transition duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        "absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-accent-600 transition-transform duration-300 group-hover/nav:scale-x-100 group-focus-within:scale-x-100",
                        isActive(link.href) && "scale-x-100",
                      )}
                      aria-hidden="true"
                    />
                  </a>
                  <div className="invisible absolute top-full left-1/2 w-[44rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-soft">
                      <div className="flex items-center justify-between gap-6 border-b border-slate-100 px-6 py-4">
                        <div>
                          <p className="font-display text-[15px] font-bold text-navy-950">
                            Complete security & technology services
                          </p>
                          <p className="mt-1 text-[13px] text-slate-500">
                            Site survey, supply, installation and support
                          </p>
                        </div>
                        <Link
                          href="/services"
                          className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-accent-700 transition hover:text-accent-600"
                        >
                          View all
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1 p-3">
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services#service-${service.slug}`}
                            className="group/item flex items-start gap-3 rounded-lg px-3 py-2.5 text-[13px] leading-snug font-medium text-slate-600 transition hover:bg-navy-50 hover:text-navy-950"
                          >
                            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-navy-50 text-navy-600 transition duration-300 group-hover/item:bg-accent-600 group-hover/item:text-white">
                              <Icon
                                name={service.icon}
                                className="h-3.5 w-3.5"
                              />
                            </span>
                            <span>{service.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={navLinkClass(link.href)}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-accent-600 transition-transform duration-300 group-hover/nav:scale-x-100",
                      isActive(link.href) && "scale-x-100",
                    )}
                    aria-hidden="true"
                  />
                </a>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={contact.phone.href}
              aria-label={`Call ZOOM TECHNOLOGIES at ${contact.phone.display}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 text-navy-900 transition hover:border-navy-300 hover:bg-navy-50 sm:hidden"
            >
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center justify-center gap-2 rounded-lg bg-accent-600 px-5 py-3 text-[13.5px] font-semibold whitespace-nowrap text-white shadow-button transition duration-300 hover:-translate-y-0.5 hover:bg-accent-700 sm:inline-flex"
            >
              Get a Quote
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-navy-200 bg-white text-navy-950 transition hover:border-navy-300 hover:bg-navy-50 lg:hidden"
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
            className="fixed inset-0 top-[77px] z-0 bg-navy-950/45 backdrop-blur-[2px] md:top-[117px] lg:hidden"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-77px)] overflow-y-auto border-b border-slate-200 bg-white shadow-soft md:max-h-[calc(100dvh-117px)] lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-x flex flex-col gap-0.5 pt-4 pb-7"
            >
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((open) => !open)}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3.5 text-left text-[17px] font-semibold text-navy-950 transition hover:bg-navy-50"
                    >
                      {link.label}
                      <ChevronDown
                        className={cn(
                          "h-4.5 w-4.5 text-slate-400 transition duration-300",
                          mobileServicesOpen && "rotate-180 text-accent-600",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileServicesOpen ? (
                      <div className="mt-1 mb-2 ml-3 flex flex-col border-l-2 border-navy-100 pl-3">
                        {services.map((service) => (
                          <a
                            key={service.slug}
                            href={`/services#service-${service.slug}`}
                            onClick={closeMobile}
                            className="rounded-md px-3 py-2.5 text-[14px] leading-snug text-slate-600 transition hover:bg-navy-50 hover:text-navy-950"
                          >
                            {service.title}
                          </a>
                        ))}
                        <Link
                          href="/services"
                          onClick={closeMobile}
                          className="mt-1 inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 text-[14px] font-semibold text-accent-700"
                        >
                          View all services
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-3.5 text-[17px] font-semibold transition hover:bg-navy-50",
                      isActive(link.href)
                        ? "text-accent-700"
                        : "text-navy-950",
                    )}
                  >
                    {link.label}
                    <ArrowRight
                      className="h-4 w-4 text-slate-300"
                      aria-hidden="true"
                    />
                  </a>
                ),
              )}

              <div className="mt-4 flex flex-col gap-4 border-t border-slate-200 pt-5">
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-button"
                >
                  Get a Quote
                </a>
                <div className="flex flex-wrap items-center justify-between gap-4 px-1">
                  <a
                    href={contact.phone.href}
                    className="inline-flex items-center gap-2 text-[15px] font-semibold text-navy-950"
                  >
                    <Phone
                      className="h-4.5 w-4.5 text-accent-600"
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
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-600"
                    aria-hidden="true"
                  />
                  {contact.address.full}
                </a>
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
