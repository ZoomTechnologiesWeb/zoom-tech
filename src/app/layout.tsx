import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "ZOOM TECHNOLOGIES | CCTV, Security & Surveillance Solutions in Chhatrapati Sambhajinagar",
  description:
    "ZOOM TECHNOLOGIES delivers CCTV installation, IP cameras, video door phones, biometric access control, fire alarms, networking and AMC services in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra. Authorized brands, professional installation and dependable after-sales support.",
  keywords: [
    "CCTV installation Chhatrapati Sambhajinagar",
    "security systems Aurangabad",
    "IP camera solutions",
    "biometric access control",
    "video door phone",
    "boom barrier installation",
    "fire alarm systems",
    "network cabling",
    "CCTV AMC",
    "security technology training",
    "ZOOM TECHNOLOGIES",
    "Patel Arcade City Chowk",
  ],
  applicationName: "ZOOM TECHNOLOGIES",
  authors: [{ name: "ZOOM TECHNOLOGIES" }],
  creator: "ZOOM TECHNOLOGIES",
  publisher: "ZOOM TECHNOLOGIES",
  category: "Security Services",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "ZOOM TECHNOLOGIES",
    title: "ZOOM TECHNOLOGIES | Next-Gen Security & Surveillance Solutions",
    description:
      "End-to-end CCTV, access control, networking and security technology solutions in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZOOM TECHNOLOGIES | Next-Gen Security & Surveillance Solutions",
    description:
      "CCTV, access control, networking and security technology solutions in Chhatrapati Sambhajinagar (Aurangabad), Maharashtra.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11131f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-dvh flex-col bg-white pt-[calc(72px+env(safe-area-inset-top))] lg:pt-[calc(84px+env(safe-area-inset-top))]"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only z-[100] focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:rounded-full focus:bg-navy-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
