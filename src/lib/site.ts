import type { IconName } from "@/components/ui/icon";

export const site = {
  name: "ZOOM TECHNOLOGIES",
  tagline: "Security • Surveillance • Access Control",
  description:
    "Complete CCTV, surveillance, access control and security technology solutions for homes, businesses and institutions in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
} as const;

export const contact = {
  email: "zoom_technologies@yahoo.in",
  phone: {
    label: "Sales & Enquiries",
    display: "+91 9028 928 097",
    href: "tel:+919028928097",
    digits: "919028928097",
  },
  office: {
    label: "Office / WhatsApp",
    display: "+91 8055 001 006",
    href: "tel:+918055001006",
    digits: "918055001006",
  },
  address: {
    full: "C/O Aamer Khan, First Floor, Block No. 1, Patel Arcade, City Chowk, Opp. Makkah Masjid, Juna Bazaar Road, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001.",
    short:
      "Patel Arcade, City Chowk, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001",
    locality: "Chhatrapati Sambhajinagar (Aurangabad), Maharashtra – 431001",
  },
  mapsUrl: "https://maps.app.goo.gl/mTyUHgap1EcL3Pnt5?g_st=ac",
  mapEmbedUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "ZOOM TECHNOLOGIES, Patel Arcade, City Chowk, Opp. Makkah Masjid, Juna Bazaar Road, Chhatrapati Sambhajinagar, Maharashtra 431001",
    ) +
    "&output=embed",
} as const;

export type SocialId = "instagram" | "facebook" | "linkedin" | "youtube";

export const socials: ReadonlyArray<{
  id: SocialId;
  label: string;
  href: string;
}> = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/aamerzoom?fqnt=MTk4YmdyZmlyMTY0bw==",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/aamerzoom",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "",
  },
];

export function whatsappUrl(
  message = "Hi ZOOM TECHNOLOGIES, I'd like to know more about your security solutions.",
): string {
  return `https://wa.me/${contact.office.digits}?text=${encodeURIComponent(message)}`;
}

export const trainingEnquiryUrl = whatsappUrl(
  "Hi ZOOM TECHNOLOGIES, I'd like to enquire about the Security Technology Training & Skill Development Academy.",
);

export const consultationUrl = whatsappUrl(
  "Hi ZOOM TECHNOLOGIES, I'd like to book a free consultation for a security solution.",
);

export const quoteUrl = whatsappUrl(
  "Hi ZOOM TECHNOLOGIES, I'd like a quote for my security requirements. Please share pricing and next steps.",
);

export const mailtoUrl = `mailto:${contact.email}`;

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: IconName;
  image: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "cctv-surveillance-installation",
    title: "CCTV Surveillance & Security Camera Installation",
    description:
      "HD CCTV setup with DVR/NVR configuration and remote viewing.",
    icon: "cctv",
    image: "/images/cctv-surveillance.png",
  },
  {
    slug: "ip-hd-camera-solutions",
    title: "IP Camera & HD Camera Solutions",
    description:
      "Crisp IP and HD cameras for indoors, outdoors and large sites.",
    icon: "camera",
    image: "/images/ip-camera.png",
  },
  {
    slug: "video-door-phone-intercom",
    title: "Video Door Phone & Video Intercom Systems",
    description:
      "See and speak to visitors before you open the door.",
    icon: "door",
    image: "/images/video-door-phone.png",
  },
  {
    slug: "biometric-attendance-access-control",
    title: "Biometric Attendance & Access Control Systems",
    description:
      "Fingerprint, face and card attendance with door access.",
    icon: "fingerprint",
    image: "/images/biometric.png",
  },
  {
    slug: "boom-barrier-automatic-gate",
    title: "Boom Barrier & Automatic Gate Solutions",
    description:
      "Smooth, dependable vehicle access with automatic barriers.",
    icon: "barrier",
    image: "/images/boom-barrier.png",
  },
  {
    slug: "fire-alarm-security-systems",
    title: "Fire Alarm & Security Systems",
    description:
      "Early-warning fire detection and integrated security protection.",
    icon: "fire",
    image: "/images/fire-alarm.png",
  },
  {
    slug: "video-monitoring-surveillance",
    title: "Video Monitoring & Surveillance Solutions",
    description:
      "Centralised monitoring and remote site surveillance.",
    icon: "monitor",
    image: "/images/video-monitoring.png",
  },
  {
    slug: "networking-structured-cabling",
    title: "Networking & Structured Cabling",
    description:
      "Neat, stable LAN, Wi-Fi and structured cabling.",
    icon: "network",
    image: "/images/networking.png",
  },
  {
    slug: "epabx-intercom-solutions",
    title: "EPABX & Intercom Solutions",
    description:
      "Reliable EPABX and intercom systems for clear internal calls.",
    icon: "phone",
    image: "/images/epabx.png",
  },
  {
    slug: "solar-cctv-cameras",
    title: "Solar CCTV Camera Solutions",
    description:
      "Solar-powered CCTV for sites without dependable grid power.",
    icon: "sun",
    image: "/images/solar-cctv.png",
  },
  {
    slug: "annual-maintenance-contracts",
    title: "Annual Maintenance Contracts (AMC)",
    description:
      "Preventive maintenance and priority support for your systems.",
    icon: "wrench",
    image: "/images/amc.png",
  },
  {
    slug: "security-system-repair-upgradation",
    title: "Security System Repair, Maintenance & Upgradation",
    description:
      "Expert repairs, maintenance and upgrades for all systems.",
    icon: "settings",
    image: "/images/repair-maintenance.png",
  },
  {
    slug: "security-technology-training-academy",
    title: "Security Technology Training & Skill Development Academy",
    description:
      "Hands-on, job-oriented training in CCTV, networking, access control and more.",
    icon: "graduation",
    image: "/images/training.png",
    featured: true,
  },
];

export type NavLink = {
  label: string;
  href: string;
  children?: ReadonlyArray<{ label: string; href: string }>;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: services.map((service) => ({
      label: service.title,
      href: `#service-${service.slug}`,
    })),
  },
  { label: "Brands", href: "#brands" },
  { label: "Training Academy", href: "#academy" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "500+", label: "Installations", icon: "cctv" as IconName },
  { value: "300+", label: "Happy Clients", icon: "users" as IconName },
  { value: "10+", label: "Authorized Brands", icon: "badge" as IconName },
  { value: "5+", label: "Years of Experience", icon: "calendar" as IconName },
];

export const aboutAchievements = [
  {
    title: "Reliable & Trusted",
    description: "Consistent quality and dependable service.",
    icon: "shieldCheck" as IconName,
  },
  {
    title: "Experienced Team",
    description: "Skilled technicians and security specialists.",
    icon: "users" as IconName,
  },
  {
    title: "Authorized Brands",
    description: "Genuine products backed by warranty.",
    icon: "badge" as IconName,
  },
  {
    title: "AMC & After-Sales Support",
    description: "Ongoing care for complete peace of mind.",
    icon: "headset" as IconName,
  },
];

export const trainingHighlights = [
  "Practical, hands-on training programs",
  "CCTV & IP camera installation skills",
  "CCTV configuration & troubleshooting",
  "Networking & structured cabling",
  "Access control & biometric systems",
  "Job-oriented, industry-led sessions",
];

export const whyChooseUs = [
  {
    title: "Complete End-to-End Solutions",
    description:
      "From site survey and supply to installation and after-sales support — everything under one roof.",
    icon: "layers" as IconName,
  },
  {
    title: "Genuine Branded Products",
    description:
      "Authorized products from leading security brands, backed by genuine warranties.",
    icon: "badge" as IconName,
  },
  {
    title: "Professional Installation",
    description:
      "Careful, standards-led workmanship by an experienced security technology team.",
    icon: "hardhat" as IconName,
  },
  {
    title: "AMC & Ongoing Support",
    description:
      "Preventive maintenance and responsive support that keep you protected year-round.",
    icon: "headset" as IconName,
  },
  {
    title: "Expert Training Academy",
    description:
      "Practical, industry-focused training that builds real installation and configuration skills.",
    icon: "graduation" as IconName,
  },
  {
    title: "Reliable & Cost-Effective",
    description:
      "Right-sized security solutions that balance performance, quality and budget.",
    icon: "handcoins" as IconName,
  },
];

export type Project = {
  title: string;
  category: string;
  blurb: string;
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    title: "Corporate Office Surveillance",
    category: "CCTV & Surveillance",
    blurb: "Multi-camera HD coverage for offices and common areas.",
    image: "/images/cctv-surveillance.png",
    alt: "Ceiling CCTV camera installed in a bright modern office",
  },
  {
    title: "Boom Barrier Installation",
    category: "Access Control",
    blurb: "Smooth vehicle entry and exit management for commercial premises.",
    image: "/images/boom-barrier.png",
    alt: "Automatic boom barrier at a commercial building entrance",
  },
  {
    title: "Biometric Access Control",
    category: "Access Control",
    blurb: "Secure, attendance-linked entry for staff and visitors.",
    image: "/images/biometric.png",
    alt: "Biometric attendance and access control device",
  },
  {
    title: "Solar CCTV Solution",
    category: "Solar CCTV",
    blurb: "Off-grid surveillance for remote, open and outdoor sites.",
    image: "/images/solar-cctv.png",
    alt: "Solar-powered CCTV camera system",
  },
  {
    title: "Centralised Control Room",
    category: "Video Monitoring",
    blurb: "A single monitoring wall for complete, real-time visibility.",
    image: "/images/video-monitoring.png",
    alt: "Security operator monitoring a multi-screen CCTV control room",
  },
];

export const testimonials = [
  {
    quote:
      "Professional team and excellent service. The CCTV setup at our offices works flawlessly.",
    name: "Imran Shaikh",
    role: "Business Owner",
    initials: "IS",
  },
  {
    quote:
      "Very reliable and timely support. Their AMC service is excellent.",
    name: "Sana Khan",
    role: "Institute Admin",
    initials: "SK",
  },
  {
    quote:
      "Great experience with Zoom Technologies. Highly recommended for security solutions.",
    name: "Rizwan Ahmed",
    role: "Property Manager",
    initials: "RA",
  },
];

export const footerServices = services.filter(
  (service) =>
    ![
      "video-door-phone-intercom",
      "epabx-intercom-solutions",
      "solar-cctv-cameras",
      "fire-alarm-security-systems",
      "security-technology-training-academy",
    ].includes(service.slug),
);

export const academyLinks = [
  { label: "Training Programs", href: "#academy" },
  { label: "CCTV Installation", href: "#academy" },
  { label: "Access Control Training", href: "#academy" },
  { label: "Networking & Cabling", href: "#academy" },
  { label: "Enquire Now", href: trainingEnquiryUrl },
];
