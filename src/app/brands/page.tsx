import type { Metadata } from "next";
import { Brands } from "@/components/home/brands";
import { FeatureGrid } from "@/components/pages/feature-grid";
import { PageHero } from "@/components/pages/page-hero";

export const metadata: Metadata = {
  title: "Authorized Security Brands | ZOOM TECHNOLOGIES",
  description:
    "See the leading security technology brands available through ZOOM TECHNOLOGIES, with genuine products and dependable support.",
};

const brandPrinciples = [
  {
    title: "Genuine products",
    description:
      "We help you choose authentic equipment from established security technology brands.",
    icon: "badge" as const,
  },
  {
    title: "Right-fit recommendations",
    description:
      "Our team matches product capability, site conditions and budget before anything is installed.",
    icon: "scanEye" as const,
  },
  {
    title: "A supported system",
    description:
      "Products work best when they are installed, configured and maintained as one dependable system.",
    icon: "headset" as const,
  },
];

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Authorized brand partners"
        title={
          <>
            Trusted technology from <span className="text-brand-700">recognized brands</span>
          </>
        }
        description="We source dependable security products and pair them with professional guidance, installation and after-sales support."
        image="/images/hero.png"
        imageAlt="Security cameras protecting a modern building"
        primary={{ label: "Find the right solution", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
      <Brands />
      <FeatureGrid
        eyebrow="Why it matters"
        title={
          <>
            Product confidence at <span className="text-brand-600">every step</span>
          </>
        }
        description="From first recommendation to future maintenance, our focus stays on a system you can rely on every day."
        items={brandPrinciples}
      />
    </>
  );
}
