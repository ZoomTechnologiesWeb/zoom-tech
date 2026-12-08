import type { Metadata } from "next";
import { Projects } from "@/components/home/projects";
import { FeatureGrid } from "@/components/pages/feature-grid";
import { PageHero } from "@/components/pages/page-hero";

export const metadata: Metadata = {
  title: "Security Installation Projects | ZOOM TECHNOLOGIES",
  description:
    "Explore CCTV, access control, solar CCTV and video monitoring installations delivered by ZOOM TECHNOLOGIES.",
};

const projectApproach = [
  {
    title: "Understand the site",
    description:
      "We start with the property, people, access points and risks that the system needs to address.",
    icon: "mapPin" as const,
  },
  {
    title: "Plan for clear coverage",
    description:
      "Equipment and placement are selected to create useful visibility without unnecessary complexity.",
    icon: "scanEye" as const,
  },
  {
    title: "Hand over with confidence",
    description:
      "Configuration, guidance and ongoing support help your team get lasting value from the installation.",
    icon: "checkCircle" as const,
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumb="Projects"
        title={
          <>
            Security systems designed for{" "}
            <span className="text-accent-600">real places</span>
          </>
        }
        description="Explore a selection of CCTV, access control, solar surveillance and monitoring solutions shaped around the needs of each site."
        image="/images/office-barrier-entrance.png"
        imageAlt="Automatic boom barrier installed at a commercial entrance"
        primary={{ label: "Discuss your project", href: "/contact" }}
        secondary={{ label: "Browse services", href: "/services" }}
      />
      <Projects />
      <FeatureGrid
        title={
          <>
            From site survey to{" "}
            <span className="text-accent-600">steady support</span>
          </>
        }
        description="A thoughtful installation process keeps the technology useful, maintainable and aligned with the way your premises operates."
        items={projectApproach}
      />
    </>
  );
}
