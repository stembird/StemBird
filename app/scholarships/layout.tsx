import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/browseNav";
import { resolveSiteUrl } from "@/lib/siteUrl";
import { fetchPageSeo } from "@/lib/fetchPageContent";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await fetchPageSeo("scholarships");
  const title = seo?.seo_title || "Scholarships in Kenya";
  const description =
    seo?.seo_meta_description ||
    "Browse bursaries and scholarships in Kenya. Filter by level, field of study, and deadline, then apply on the funder site.";
  const url = resolveSiteUrl(seo?.seo_canonical_url || `${SITE_URL}/scholarships`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | StemBird`,
      description,
      url,
      type: "website",
      siteName: "StemBird",
    },
  };
}

export default function ScholarshipsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
