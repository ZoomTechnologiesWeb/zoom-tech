import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Testimonials } from "@/components/home/testimonials";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { PageHero } from "@/components/pages/page-hero";

export const metadata: Metadata = {
  title: "About Us | ZOOM TECHNOLOGIES",
  description:
    "Learn about ZOOM TECHNOLOGIES and our approach to dependable security, surveillance, access control and networking solutions.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About ZOOM TECHNOLOGIES"
        title={
          <>
            Security expertise built around <span className="text-brand-700">trust</span>
          </>
        }
        description="We design, supply, install and maintain security technology solutions for homes, businesses, industries and institutions in Chhatrapati Sambhajinagar and beyond."
        image="/images/about-office.png"
        imageAlt="ZOOM TECHNOLOGIES office facade in Chhatrapati Sambhajinagar"
        primary={{ label: "Explore our services", href: "/services" }}
        secondary={{ label: "Talk to our team", href: "/contact" }}
      />
      <About />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
