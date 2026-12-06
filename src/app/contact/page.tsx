import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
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
        eyebrow="Get in touch"
        title={
          <>
            Let&apos;s plan a safer, more connected <span className="text-brand-700">site</span>
          </>
        }
        description="Tell us what you are trying to protect, connect or improve. Our team can help you map the right next step."
        image="/images/video-monitoring.png"
        imageAlt="Security support team monitoring surveillance screens"
        imageClassName="object-cover object-center"
        primary={{ label: "Chat on WhatsApp", href: whatsappUrl(), external: true }}
        secondary={{ label: "Call sales", href: contact.phone.href }}
      />

      <section className="relative overflow-hidden bg-[#f7faff] py-20 lg:py-24">
        <div className="container-x relative">
          <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <Reveal>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-navy-950 via-brand-900 to-brand-700 p-7 text-white shadow-soft sm:p-9">
                <h2 className="max-w-sm font-display text-2xl leading-tight font-bold text-white sm:text-[1.8rem]">
                  A direct line to the right solution
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-white/70">
                  Use the form to prepare a WhatsApp enquiry, or reach us directly
                  using the details below.
                </p>
                <div className="mt-8 flex flex-col gap-5 border-t border-white/15 pt-7">
                  <a href={contact.phone.href} className="group flex items-start gap-3 text-white/80 transition duration-300 ease-out hover:text-white">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-brand-200" aria-hidden="true" />
                    <span>
                      <span className="block text-[12px] font-semibold tracking-[0.12em] text-white/55 uppercase">Sales &amp; enquiries</span>
                      <span className="mt-1 block text-[16px] font-medium">{contact.phone.display}</span>
                    </span>
                  </a>
                  <a href={`mailto:${contact.email}`} className="group flex items-start gap-3 text-white/80 transition duration-300 ease-out hover:text-white">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-brand-200" aria-hidden="true" />
                    <span>
                      <span className="block text-[12px] font-semibold tracking-[0.12em] text-white/55 uppercase">Email</span>
                      <span className="mt-1 block break-all text-[16px] font-medium">{contact.email}</span>
                    </span>
                  </a>
                  <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-white/80 transition duration-300 ease-out hover:text-white">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-brand-200" aria-hidden="true" />
                    <span>
                      <span className="block text-[12px] font-semibold tracking-[0.12em] text-white/55 uppercase">Office</span>
                      <span className="mt-1 block text-[14.5px] leading-6">{contact.address.short}</span>
                    </span>
                  </a>
                </div>
                <div className="mt-auto flex items-center gap-3 border-t border-white/15 pt-7">
                  <span className="text-[12px] font-semibold tracking-[0.12em] text-white/55 uppercase">Follow us</span>
                  <SocialLinks size="sm" className="gap-2" itemClassName="bg-white/10" />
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
