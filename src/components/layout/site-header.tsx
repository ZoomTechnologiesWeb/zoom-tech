"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Calendar, Menu, Phone, X } from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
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
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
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

  const navLinkClass = (href: string) =>
    cn(
      "group/nav relative inline-flex items-center px-4 py-2.5 text-[14px] font-semibold tracking-[-0.01em] transition-all duration-300",
      isActive(href)
        ? "text-accent-700"
        : "text-slate-700 hover:text-accent-700",
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)]">
      <div
        className={cn(
          "border-b bg-white/95 backdrop-blur-xl transition-[border-color,box-shadow] duration-300",
          scrolled
            ? "border-transparent shadow-header"
            : "border-slate-200/80",
        )}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4 lg:h-[84px]">
          <Link
            href="/"
            className="shrink-0"
            aria-label="ZOOM TECHNOLOGIES — go to home"
            onClick={closeMobile}
          >
            <Image
              src="/images/final_logo.png"
              alt="ZOOM TECHNOLOGIES"
              width={1774}
              height={887}
              priority
              sizes="(min-width: 768px) 160px, 128px"
              className="h-16 w-auto md:h-20"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden flex-1 items-center justify-center gap-0.5 xl:flex"
          >
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="group relative">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(navLinkClass(link.href), "inline-flex items-center")}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute inset-x-4 bottom-1 h-[2px] origin-left scale-x-0 bg-accent-600 transition-transform duration-300 group-hover/nav:scale-x-100",
                        isActive(link.href) && "scale-x-100",
                      )}
                      aria-hidden="true"
                    />
                  </Link>
                  <div className="invisible absolute top-full left-1/2 w-[38rem] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-soft">
                      <div className="grid grid-cols-2 gap-1">
                        {services.slice(0, 8).map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services#service-${service.slug}`}
                            className="rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-600 transition hover:bg-accent-50 hover:text-accent-700"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/services"
                        className="mt-2 block border-t border-slate-100 px-3 pt-3 text-[13px] font-semibold text-accent-700 transition hover:text-accent-800"
                      >
                        View all services
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={navLinkClass(link.href)}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-4 bottom-1 h-[2px] origin-left scale-x-0 bg-accent-600 transition-transform duration-300 group-hover/nav:scale-x-100",
                      isActive(link.href) && "scale-x-100",
                    )}
                    aria-hidden="true"
                  />
                </Link>
              ),
            )}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={contact.phone.href}
              aria-label={`Call ZOOM TECHNOLOGIES at ${contact.phone.display}`}
              className="hidden min-h-11 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-2.5 text-[13.5px] font-semibold whitespace-nowrap text-navy-950 shadow-sm transition duration-300 ease-out hover:-translate-y-0.5 hover:border-accent-200 hover:bg-accent-50 hover:text-accent-700 sm:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center justify-center gap-2 rounded-md bg-accent-600 px-5 py-2.5 text-[13.5px] font-semibold whitespace-nowrap text-white shadow-button transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-700 hover:shadow-[0_16px_32px_-14px_rgba(185,28,28,0.6)] sm:inline-flex"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Survey
            </a>
            <a
              href={contact.phone.href}
              aria-label={`Call ZOOM TECHNOLOGIES at ${contact.phone.display}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-navy-200 text-navy-950 transition hover:border-accent-200 hover:bg-accent-50 hover:text-accent-700 sm:hidden"
            >
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-navy-200 bg-white text-navy-950 transition hover:border-accent-200 hover:bg-accent-50 hover:text-accent-700 xl:hidden"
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
            className="fixed inset-x-0 top-[calc(72px+env(safe-area-inset-top))] bottom-0 z-0 bg-navy-950/45 backdrop-blur-[2px] xl:hidden lg:top-[calc(84px+env(safe-area-inset-top))]"
            onClick={closeMobile}
            aria-hidden="true"
          />
          <div
            id="mobile-navigation"
            className="fixed inset-x-0 top-[calc(72px+env(safe-area-inset-top))] z-10 max-h-[calc(100dvh-72px-env(safe-area-inset-top))] overflow-y-auto overscroll-contain border-b border-slate-200 bg-white shadow-soft xl:hidden lg:top-[calc(84px+env(safe-area-inset-top))] lg:max-h-[calc(100dvh-84px-env(safe-area-inset-top))]"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-x flex min-w-0 flex-col gap-1 py-4 pb-[max(1.75rem,env(safe-area-inset-bottom))]"
            >
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((open) => !open)}
                      className="flex min-h-12 w-full items-center px-3 py-3 text-left text-[16px] font-semibold text-navy-950 transition hover:bg-accent-50 hover:text-accent-700"
                    >
                      {link.label}
                    </button>
                    {mobileServicesOpen ? (
                      <div className="mt-1 mb-2 ml-3 flex flex-col border-l-2 border-accent-100 pl-3">
                        {link.children.map((service) => (
                          <Link
                            key={service.label}
                            href={service.href}
                            onClick={closeMobile}
                            className="px-3 py-2.5 text-[14px] leading-snug text-slate-600 transition hover:bg-accent-50 hover:text-accent-700"
                          >
                            {service.label}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMobile}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center px-3 py-3 text-[16px] font-semibold transition hover:bg-accent-50 hover:text-accent-700",
                      isActive(link.href) ? "text-accent-700" : "text-navy-950",
                    )}
                  >
                    {link.label}
                  </Link>
                ),
              )}

              <div className="mt-3 flex flex-col gap-4 border-t border-slate-200 pt-5">
                <a
                  href={quoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="inline-flex min-h-12 items-center justify-center rounded-md bg-accent-600 px-5 py-3 text-[15px] font-semibold text-white shadow-button transition hover:bg-accent-700"
                >
                  Book a survey
                </a>
                <div className="flex flex-wrap items-center justify-between gap-4 px-1">
                  <a
                    href={contact.phone.href}
                    className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-navy-950"
                  >
                    <Phone className="h-4.5 w-4.5 text-accent-600" aria-hidden="true" />
                    {contact.phone.display}
                  </a>
                  <SocialLinks size="sm" variant="plain" />
                </div>
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
