import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Contact } from "@/components/home/contact";
import { EnquiryForm } from "@/components/pages/enquiry-form";
import { PageHero } from "@/components/pages/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { contact, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact ZOOM TECHNOLOGIES",
  description:
    "Contact ZOOM TECHNOLOGIES for CCTV, access control, networking, AMC, training and security technology enquiries in Chhatrapati Sambhajinagar.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title={
          <>
            Let&apos;s plan a safer, more connected{" "}
            <span className="text-accent-600">site</span>
          </>
        }
        description="Tell us what you are trying to protect, connect or improve. Our team can help you map the right next step."
        image="/images/video-monitoring.png"
        imageAlt="Security support team monitoring surveillance screens"
        imageClassName="object-cover object-center"
        primary={{
          label: "Chat on WhatsApp",
          href: whatsappUrl(),
          external: true,
        }}
        secondary={{ label: "Call sales", href: contact.phone.href }}
      />

      <section className="relative overflow-hidden bg-white py-8 lg:py-12">
        <div className="container-x relative">
          <div className="grid gap-5 lg:grid-cols-[0.84fr_1.16fr] lg:items-stretch">
            <Reveal>
              <div className="relative flex h-auto flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-navy-950 sm:p-8">
                <div
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent-50"
                  aria-hidden="true"
                />
                <h2 className="max-w-sm text-2xl leading-tight font-bold text-navy-950 sm:text-[1.85rem]">
                  A direct line to the right solution
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-600">
                  Use the form to prepare a WhatsApp enquiry, or reach us
                  directly using the details below.
                </p>
                <div className="mt-8 flex flex-col gap-5 border-t border-slate-200 pt-7">
                  <a
                    href={contact.phone.href}
                    className="group flex items-start gap-3 text-slate-600 transition duration-300 ease-out hover:text-accent-700"
                  >
                    <Phone
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-accent-600"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                        Sales &amp; enquiries
                      </span>
                      <span className="mt-1 block text-[15.5px] font-semibold">
                        {contact.phone.display}
                      </span>
                    </span>
                  </a>
                  <a
                    href={contact.office.href}
                    className="group flex items-start gap-3 text-slate-600 transition duration-300 ease-out hover:text-accent-700"
                  >
                    <MessageCircle
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-accent-600"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                        Office / WhatsApp
                      </span>
                      <span className="mt-1 block text-[15.5px] font-semibold">
                        {contact.office.display}
                      </span>
                    </span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="group flex items-start gap-3 text-slate-600 transition duration-300 ease-out hover:text-accent-700"
                  >
                    <Mail
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-accent-600"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                        Email
                      </span>
                      <span className="mt-1 block break-all text-[15px] font-semibold">
                        {contact.email}
                      </span>
                    </span>
                  </a>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-slate-600 transition duration-300 ease-out hover:text-accent-700"
                  >
                    <MapPin
                      className="mt-1 h-4.5 w-4.5 shrink-0 text-accent-600"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                        Office
                      </span>
                        <span className="mt-1 block text-[13.5px] leading-6 text-slate-600">
                        {contact.address.short}
                      </span>
                    </span>
                  </a>
                </div>
                <div className="mt-7 flex items-center gap-3 border-t border-slate-200 pt-6">
                  <span className="text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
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
            </Reveal>
            <Reveal delay={100}>
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
