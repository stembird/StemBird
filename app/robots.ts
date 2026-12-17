import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteUrl";

/**
 * /robots.txt (Next.js metadata route).
 * Allow crawlers on all public pages; keep auth, account, employer dashboard,
 * payment and API routes out of the index.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/dashboard/",
          "/auth",
          "/post-job",
          "/blog/create",
          "/blog/edit/",
          "/cv/",
          "/payments/",
          "/newsletter/confirmed",
          "/newsletter/unsubscribed",
          "/thumbnail-test",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
