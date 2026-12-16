import type { Metadata } from "next";
import Script from "next/script";
import CVMakerLanding from "@/components/cv/CVMakerLanding";
import { SITE_URL } from "@/lib/siteUrl";

const TITLE = "Free Online CV Maker – Build a Professional CV";
const DESCRIPTION =
  "Build a professional, ATS-friendly CV online with StemBird. Pick a template, fill in the blanks, and download a CV built for Kenya's job market — free to build and preview.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "cv maker",
    "cv maker kenya",
    "resume builder",
    "free cv maker",
    "ats cv template",
    "online cv builder",
    "create cv online",
  ],
  alternates: { canonical: "/cv-maker" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/cv-maker",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "StemBird CV Maker",
  url: `${SITE_URL}/cv-maker`,
  description: DESCRIPTION,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "KES",
  },
  publisher: {
    "@type": "Organization",
    name: "StemBird",
    url: SITE_URL,
  },
};

export default function CVMakerPage() {
  return (
    <>
      <Script
        id="cv-maker-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <CVMakerLanding />
    </>
  );
}
