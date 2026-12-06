import type { Metadata } from "next";
import { Academy } from "@/components/home/academy";
import { FeatureGrid } from "@/components/pages/feature-grid";
import { PageHero } from "@/components/pages/page-hero";
import { trainingEnquiryUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Security Technology Training Academy | ZOOM TECHNOLOGIES",
  description:
    "Build practical skills in CCTV, networking, access control and security technology with the ZOOM TECHNOLOGIES Training Academy.",
};

const learningPaths = [
  {
    title: "CCTV installation fundamentals",
    description:
      "Understand camera types, placement, cabling and the practical choices behind a reliable installation.",
    icon: "cctv" as const,
  },
  {
    title: "Configuration and troubleshooting",
    description:
      "Build confidence with recording, remote viewing, system setup and the troubleshooting habits technicians need.",
    icon: "settings" as const,
  },
  {
    title: "Connected security systems",
    description:
      "Learn how networking, access control, biometrics and related systems work together on real sites.",
    icon: "network" as const,
  },
];

export default function TrainingAcademyPage() {
  return (
    <>
      <PageHero
        eyebrow="Training & skill development academy"
        title={
          <>
            Build practical skills in <span className="text-sky-600">security technology</span>
          </>
        }
        description="Hands-on, job-oriented learning for students, technicians and teams who want to work confidently with modern security systems."
        image="/images/training.png"
        imageAlt="Instructor leading a practical CCTV security training session"
        imageClassName="object-cover object-[76%_center]"
        primary={{
          label: "Enquire for training",
          href: trainingEnquiryUrl,
          external: true,
        }}
        secondary={{ label: "Contact the team", href: "/contact" }}
      />
      <Academy />
      <FeatureGrid
        id="training-programs"
        eyebrow="What you can learn"
        title={
          <>
            Training that connects <span className="text-brand-600">theory to the field</span>
          </>
        }
        description="The academy focuses on useful, repeatable skills that help learners understand equipment, complete work neatly and keep systems performing."
        items={learningPaths}
      />
    </>
  );
}
