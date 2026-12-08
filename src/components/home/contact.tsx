import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { CtaLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { consultationUrl, contact, whatsappUrl } from "@/lib/site";

const contactRows = [
  {
    icon: Phone,
    label: contact.phone.label,
    value: contact.phone.display,
    href: contact.phone.href,
    external: false,
  },
  {
    icon: MessageCircle,
    label: contact.office.label,
    value: contact.office.display,
    href: contact.office.href,
    external: false,
  },
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    external: false,
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: contact.address.full,
    href: contact.mapsUrl,
    external: true,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-28 overflow-hidden bg-mist py-8 md:scroll-mt-40 lg:py-12"
    >
      <div className="container-x relative">
        <div className="grid gap-5 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal>
            <div className="relative flex h-auto flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-7 text-navy-950 shadow-card sm:p-9 lg:p-10">
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-50"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute right-8 bottom-8 hidden h-20 w-20 border border-accent-100 lg:block"
                aria-hidden="true"
              />

              <div className="relative">
                <h2
                  id="contact-heading"
                  className="max-w-xl text-[2rem] leading-[1.08] font-bold text-navy-950 sm:text-[2.4rem] lg:text-[2.75rem]"
                >
                  Let&apos;s secure what matters to you.
                </h2>
                <p className="mt-5 max-w-lg text-[15.5px] leading-7 text-slate-600">
                  Have a project in mind? Get a free consultation and site
                  survey from our security experts in Chhatrapati
                  Sambhajinagar.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <CtaLink
                    href={consultationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Free Consultation
                  </CtaLink>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-navy-200 bg-white px-5 py-3.5 text-[15px] font-semibold text-navy-950 transition duration-300 hover:border-accent-200 hover:bg-accent-50"
                  >
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="mt-9 grid gap-4 border-t border-slate-200 pt-7 sm:grid-cols-2">
                  {contactRows.map((row) => (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noopener noreferrer" : undefined}
                      className="group -m-2 flex items-start gap-3 rounded-lg p-2 transition hover:bg-accent-50"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-accent-50 text-accent-700 transition group-hover:bg-accent-600 group-hover:text-white">
                        <row.icon
                          className="h-4 w-4"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                          {row.label}
                        </span>
                        <span
                          className={
                            row.label === "Office Address"
                              ? "mt-1.5 block text-[13.5px] leading-6 text-slate-600 transition group-hover:text-navy-950"
                              : "mt-1.5 block text-[14.5px] font-medium text-navy-950 transition group-hover:text-accent-700"
                          }
                        >
                          {row.value}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
                    Follow us
                  </span>
                  <SocialLinks
                    size="sm"
                    className="gap-2"
                    variant="plain"
                    itemClassName="bg-accent-50"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
              <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-start sm:justify-between lg:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[16.5px] font-bold text-navy-950">
                      Our Office Location
                    </h3>
                    <p className="mt-1.5 max-w-[18rem] text-[14px] leading-6 text-slate-500">
                      {contact.address.short}
                    </p>
                  </div>
                </div>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-[13px] font-semibold text-navy-950 transition duration-300 hover:border-navy-300 hover:bg-navy-50"
                >
                  Open in Maps
                </a>
              </div>

              <div className="relative min-h-[340px] flex-1 bg-navy-50">
                <iframe
                  title="ZOOM TECHNOLOGIES office location on Google Maps"
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-4">
                <p className="flex items-center gap-2 text-[13px] leading-6 text-slate-500">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-navy-50 text-navy-700">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  Patel Arcade, City Chowk, Juna Bazaar Road
                </p>
                <a
                  href={contact.phone.href}
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-navy-950 transition hover:text-accent-700"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {contact.phone.display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="mt-6 text-center text-[13.5px] text-slate-500">
            Looking for training or brand information?{" "}
            <Link
              href="/training-academy"
              className="font-semibold text-accent-700 underline decoration-accent-200 underline-offset-4 transition hover:text-accent-600"
            >
              Visit the Training Academy
            </Link>{" "}
            or{" "}
            <Link
              href="/brands"
              className="font-semibold text-accent-700 underline decoration-accent-200 underline-offset-4 transition hover:text-accent-600"
            >
              explore our brands
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
