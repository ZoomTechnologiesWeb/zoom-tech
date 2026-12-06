import type { Metadata } from "next";
import { Services } from "@/components/home/services";
import { FeatureGrid } from "@/components/pages/feature-grid";
import { PageHero } from "@/components/pages/page-hero";

export const metadata: Metadata = {
  title: "Security Services | ZOOM TECHNOLOGIES",
  description:
    "Explore CCTV, access control, fire alarm, networking, AMC, repair and security technology training services from ZOOM TECHNOLOGIES.",
};

const servicePrinciples = [
  {
    title: "One accountable partner",
    description:
      "Keep planning, product selection, installation and ongoing support connected from the first conversation.",
    icon: "layers" as const,
  },
  {
    title: "Solutions that fit the site",
    description:
      "Choose the right mix of cameras, access, networking and protection for the way your premises actually works.",
    icon: "shieldCheck" as const,
  },
  {
    title: "Support beyond installation",
    description:
      "Stay protected with maintenance, repairs, upgrades and a team that remains available after handover.",
    icon: "headset" as const,
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Security & technology services"
        title={
          <>
            Complete protection for the places that <span className="text-brand-700">matter</span>
          </>
        }
        description="From a single home camera to a connected commercial site, we bring products, installation and support together under one roof."
        image="/images/cctv-surveillance.png"
        imageAlt="CCTV surveillance camera installation"
        imageClassName="object-cover object-[68%_center]"
        primary={{ label: "Request a site survey", href: "/contact" }}
        secondary={{ label: "View recent projects", href: "/projects" }}
      />
      <Services />
      <FeatureGrid
        eyebrow="Our approach"
        title={
          <>
            Practical solutions, <span className="text-brand-600">carefully delivered</span>
          </>
        }
        description="Every service is shaped around reliable performance, clear communication and a clean installation experience."
        items={servicePrinciples}
      />
    </>
  );
}
