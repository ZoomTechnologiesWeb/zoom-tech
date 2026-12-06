import {
  Headset,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SocialLinks } from "@/components/ui/social-links";
import { CtaLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-heading";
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
    icon: Headset,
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
      className="relative scroll-mt-24 overflow-hidden bg-[#f7faff] py-24 md:scroll-mt-36 lg:py-28"
    >
      <div
        className="absolute inset-0 bg-grid-soft opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal>
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-brand-900 to-brand-700 p-8 text-white shadow-soft sm:p-10 lg:p-11">
              <div
                className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-12 -right-4 h-48 w-48 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute right-8 -bottom-20 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-dots-soft opacity-[0.08]"
                aria-hidden="true"
              />

              <div className="relative">
                <Eyebrow tone="dark">Get in Touch</Eyebrow>
                <h2
                  id="contact-heading"
                  className="mt-5 max-w-xl text-[2rem] leading-[1.1] font-bold text-white sm:text-[2.4rem] lg:text-[2.75rem]"
                >
                  Let&apos;s secure what matters to you.
                </h2>
                <p className="mt-5 max-w-lg text-[16px] leading-8 text-white/70">
                  Have a project in mind? Get a free consultation and site
                  survey from our security experts in Chhatrapati
                  Sambhajinagar.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <CtaLink
                    href={consultationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Free Consultation
                  </CtaLink>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white transition duration-300 ease-out hover:border-white/55 hover:bg-white/10"
                  >
                    Chat on WhatsApp
                  </a>
                </div>

                <div className="mt-9 grid gap-5 border-t border-white/15 pt-8 sm:grid-cols-2">
                  {contactRows.map((row) => (
                    <a
                      key={row.label}
                      href={row.href}
                      target={row.external ? "_blank" : undefined}
                      rel={row.external ? "noopener noreferrer" : undefined}
                      className="group -m-3 flex items-start gap-3 rounded-2xl p-3 transition hover:bg-white/[0.06]"
                    >
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-200 ring-1 ring-white/15 transition group-hover:bg-white/15 group-hover:text-white">
                        <row.icon
                          className="h-4.5 w-4.5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                          {row.label}
                        </span>
                        <span
                          className={
                            row.label === "Office Address"
                              ? "mt-1.5 block text-[14.5px] leading-6 text-white/80 transition group-hover:text-white"
                              : "mt-1.5 block text-[15.5px] font-medium text-white/90 transition group-hover:text-white"
                          }
                        >
                          {row.value}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-7">
                  <span className="text-[12.5px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    Follow us
                  </span>
                  <SocialLinks
                    size="sm"
                    className="gap-2"
                    itemClassName="bg-white/10"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              <div className="flex flex-col gap-5 border-b border-slate-200 p-6 sm:flex-row sm:items-start sm:justify-between lg:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-navy-900">
                      Our Office Location
                    </h3>
                    <p className="mt-1.5 max-w-[18rem] text-[14.5px] leading-6 text-slate-600">
                      {contact.address.short}
                    </p>
                  </div>
                </div>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-[14px] font-semibold text-brand-700 shadow-sm transition duration-300 ease-out hover:border-brand-200 hover:bg-brand-50"
                >
                  Open in Google Maps
                </a>
              </div>

              <div className="relative min-h-[360px] flex-1 bg-slate-100">
                <iframe
                  title="ZOOM TECHNOLOGIES office location on Google Maps"
                  src={contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-5">
                <p className="flex items-center gap-2.5 text-[13.5px] leading-6 text-slate-600">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  Patel Arcade, City Chowk, Juna Bazaar Road
                </p>
                <a
                  href={contact.phone.href}
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-700 transition hover:text-brand-900"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {contact.phone.display}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
