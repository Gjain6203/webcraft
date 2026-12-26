import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { FloatingEnquiry } from "@/components/ui/FloatingEnquiry";
import { SITE_URL, companyInfo, contactInfo } from "@/data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${companyInfo.name} | ${companyInfo.tagline}`,
    template: `%s | ${companyInfo.name}`,
  },
  description: companyInfo.description,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: companyInfo.name,
    title: `${companyInfo.name} | ${companyInfo.tagline}`,
    description: companyInfo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyInfo.name} | ${companyInfo.tagline}`,
    description: companyInfo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: companyInfo.name,
    legalName: companyInfo.legalName,
    description: companyInfo.description,
    url: SITE_URL,
    email: contactInfo.email,
    areaServed: ["Jaipur", "Rajasthan", "India", "Worldwide"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    sameAs: Object.values(contactInfo.socials),
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jakarta.variable} dark`}>
      <body className="min-h-screen bg-[#060B16] font-sans text-[#F8FAFC] antialiased selection:bg-[#FF9D24]/30 selection:text-[#F8FAFC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#FF9D24] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111827]"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationJsonLd} />
        <GoogleAnalytics />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <FloatingEnquiry />
      </body>
    </html>
  );
}
