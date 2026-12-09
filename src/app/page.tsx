import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Brands } from "@/components/home/brands";
import { About } from "@/components/home/about";
import { Academy } from "@/components/home/academy";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { Projects } from "@/components/home/projects";
import { Testimonials } from "@/components/home/testimonials";
import { Contact } from "@/components/home/contact";
import { contact, socials } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "ZOOM TECHNOLOGIES",
  description:
    "Trusted security and surveillance solutions provider in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra offering CCTV, IP cameras, video intercoms, biometric access control, fire alarms, networking, AMC and security technology training.",
  image: "/images/about-office.png",
  logo: "/images/final_logo.png",
  telephone: contact.phone.display,
  email: contact.email,
  hasMap: contact.mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "C/O Aamer Khan, First Floor, Block No. 1, Patel Arcade, City Chowk, Opp. Makkah Masjid, Juna Bazaar Road",
    addressLocality: "Chhatrapati Sambhajinagar (Aurangabad)",
    addressRegion: "Maharashtra",
    postalCode: "431001",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Chhatrapati Sambhajinagar (Aurangabad)",
  },
  sameAs: socials
    .filter((social) => Boolean(social.href))
    .map((social) => social.href),
  knowsAbout: [
    "CCTV surveillance and installation",
    "IP and HD camera solutions",
    "Video door phones and intercoms",
    "Biometric attendance and access control",
    "Boom barriers and automatic gates",
    "Fire alarm and security systems",
    "Video monitoring solutions",
    "Networking and structured cabling",
    "EPABX and intercom systems",
    "Solar CCTV cameras",
    "Annual maintenance contracts",
    "Security technology training",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Services />
      <Brands />
      <About />
      <Academy />
      <WhyChooseUs />
      <Projects />
      <Testimonials />
      <Contact />
    </>
  );
}
