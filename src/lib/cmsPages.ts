import { SITE_URL } from './siteUrl'

export type CmsPage = {
  slug: string;
  label: string;
  defaultUrl?: string;
  defaultCanonical?: string;
  hasSeo: boolean;
};

export type DefaultSection = {
  section_key: string;
  content_type: "text" | "html" | "json" | "number";
  content_value: string;
  metadata?: Record<string, string>;
  seo_title?: string;
  seo_meta_description?: string;
  seo_url_slug?: string;
  seo_canonical_url?: string;
  seo_h1_title?: string;
};

/**
 * Pages the admin Content & SEO editor can manage.
 * Keep this in sync with public site chrome and jobs browse hubs.
 */
export const CMS_PAGES: CmsPage[] = [
  { slug: "navigation", label: "Navigation", hasSeo: false },
  {
    slug: "home",
    label: "Homepage",
    defaultUrl: "/",
    defaultCanonical: `${SITE_URL}/`,
    hasSeo: true,
  },
  {
    slug: "jobs",
    label: "All Jobs",
    defaultUrl: "/jobs",
    defaultCanonical: `${SITE_URL}/jobs`,
    hasSeo: true,
  },
  {
    slug: "jobs-industries",
    label: "Jobs by Industry",
    defaultUrl: "/jobs/industries",
    defaultCanonical: `${SITE_URL}/jobs/industries`,
    hasSeo: true,
  },
  {
    slug: "jobs-functions",
    label: "Jobs by Function",
    defaultUrl: "/jobs/functions",
    defaultCanonical: `${SITE_URL}/jobs/functions`,
    hasSeo: true,
  },
  {
    slug: "jobs-counties",
    label: "Jobs by County",
    defaultUrl: "/jobs/counties",
    defaultCanonical: `${SITE_URL}/jobs/counties`,
    hasSeo: true,
  },
  {
    slug: "scholarships",
    label: "Scholarships",
    defaultUrl: "/scholarships",
    defaultCanonical: `${SITE_URL}/scholarships`,
    hasSeo: true,
  },
  {
    slug: "companies",
    label: "Companies",
    defaultUrl: "/companies",
    defaultCanonical: `${SITE_URL}/companies`,
    hasSeo: true,
  },
  {
    slug: "services-cv",
    label: "CV Services",
    defaultUrl: "/services/cv",
    defaultCanonical: `${SITE_URL}/services/cv`,
    hasSeo: true,
  },
  {
    slug: "services-linkedin",
    label: "LinkedIn Services",
    defaultUrl: "/services/linkedin",
    defaultCanonical: `${SITE_URL}/services/linkedin`,
    hasSeo: true,
  },
  {
    slug: "services-cover-letter",
    label: "Cover Letter Services",
    defaultUrl: "/services/cover-letter",
    defaultCanonical: `${SITE_URL}/services/cover-letter`,
    hasSeo: true,
  },
  {
    slug: "about",
    label: "About Us",
    defaultUrl: "/about",
    defaultCanonical: `${SITE_URL}/about`,
    hasSeo: true,
  },
  {
    slug: "contact",
    label: "Contact Us",
    defaultUrl: "/contact",
    defaultCanonical: `${SITE_URL}/contact`,
    hasSeo: true,
  },
];

export const SEO_CMS_PAGES = CMS_PAGES.filter((page) => page.hasSeo);

/** Default copy for new / missing CMS keys so the editor stays aligned with the live site. */
export const DEFAULT_PAGE_CONTENT: Record<string, DefaultSection[]> = {
  navigation: [
    {
      section_key: "nav_browse_label",
      content_type: "text",
      content_value: "Browse Jobs",
      metadata: { location: "header", note: "Desktop and mobile nav trigger" },
    },
    {
      section_key: "nav_browse_all_jobs",
      content_type: "text",
      content_value: "All jobs",
      metadata: { href: "/jobs" },
    },
    {
      section_key: "nav_browse_all_jobs_description",
      content_type: "text",
      content_value: "Search and filter every live role",
    },
    {
      section_key: "nav_browse_by_industry",
      content_type: "text",
      content_value: "By industry",
      metadata: { href: "/jobs/industries" },
    },
    {
      section_key: "nav_browse_by_industry_description",
      content_type: "text",
      content_value: "See which sectors are hiring now",
    },
    {
      section_key: "nav_browse_by_function",
      content_type: "text",
      content_value: "By function",
      metadata: { href: "/jobs/functions" },
    },
    {
      section_key: "nav_browse_by_function_description",
      content_type: "text",
      content_value: "Browse jobs by what you do",
    },
    {
      section_key: "nav_browse_by_county",
      content_type: "text",
      content_value: "By county",
      metadata: { href: "/jobs/counties" },
    },
    {
      section_key: "nav_browse_by_county_description",
      content_type: "text",
      content_value: "Find roles across Kenya's 47 counties",
    },
  ],
  jobs: [
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Find STEM Jobs in Kenya",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value:
        "Explore opportunities across science, healthcare, technology, engineering, mathematics, and technical education.",
    },
  ],
  "jobs-industries": [
    {
      section_key: "eyebrow",
      content_type: "text",
      content_value: "Browse jobs",
    },
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Jobs by Industry",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value:
        "Pick a sector to see live roles. Industry names are shown in full so you can compare hiring at a glance.",
    },
  ],
  "jobs-functions": [
    {
      section_key: "eyebrow",
      content_type: "text",
      content_value: "Browse jobs",
    },
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Jobs by Function",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value:
        "Every field we hire for — including those with no live roles right now. Search, sort, and click through to open jobs.",
    },
  ],
  "jobs-counties": [
    {
      section_key: "eyebrow",
      content_type: "text",
      content_value: "Browse jobs",
    },
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Jobs by County",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value:
        "The interactive map belongs here — tap a county or pick from the ranked list to see live jobs nearby.",
    },
  ],
  scholarships: [
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Scholarships in Kenya",
      seo_title: "Scholarships in Kenya | StemBird",
      seo_meta_description:
        "Browse bursaries and scholarships in Kenya. Filter by level, field of study, and deadline, then apply on the funder site.",
      seo_url_slug: "/scholarships",
      seo_canonical_url: `${SITE_URL}/scholarships`,
      seo_h1_title: "Scholarships in Kenya",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value:
        "Bursaries and funded study awards from universities, foundations, and government programmes. Filter by level and field, then apply on the funder site.",
    },
  ],
  companies: [
    {
      section_key: "eyebrow",
      content_type: "text",
      content_value: "Employers on StemBird",
    },
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Companies",
      seo_title: "Companies by Industry | StemBird",
      seo_meta_description:
        "Browse Kenyan employers by industry on StemBird. Pick a sector to see company profiles and open jobs.",
      seo_url_slug: "/companies",
      seo_canonical_url: `${SITE_URL}/companies`,
      seo_h1_title: "Companies",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value:
        "Choose an industry to explore employers hiring in Kenya — or browse all companies at once.",
    },
  ],
  about: [
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "About StemBird",
      seo_title:
        "About StemBird | STEM Careers and Employers in Kenya",
      seo_meta_description:
        "Learn how StemBird helps STEM professionals discover opportunities and employers connect with candidates across Kenya.",
      seo_url_slug: "/about",
      seo_canonical_url: `${SITE_URL}/about`,
      seo_h1_title: "About StemBird",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value: "A career platform for professionals and employers across STEM.",
    },
    {
      section_key: "story_title",
      content_type: "text",
      content_value: "Why We Built StemBird",
    },
    {
      section_key: "story_p1",
      content_type: "text",
      content_value:
        "Many capable job seekers struggle to find roles that reflect their skills. Employers also spend time reviewing applications that do not match what they need. The hiring process can be clearer for both sides.",
    },
    {
      section_key: "story_p2",
      content_type: "text",
      content_value:
        "StemBird helps candidates discover opportunities across STEM and gives employers tools to present roles and connect with professionals whose skills fit their needs. Free career tools help job seekers prepare their CVs, cover letters, and professional profiles.",
    },
    {
      section_key: "story_p3",
      content_type: "text",
      content_value:
        "Our goal is to make it easier for professionals to find relevant opportunities and for employers to reach qualified candidates.",
    },
    {
      section_key: "values_title",
      content_type: "text",
      content_value: "Our Core Values",
    },
    {
      section_key: "value_speed_title",
      content_type: "text",
      content_value: "Speed",
    },
    {
      section_key: "value_speed_body",
      content_type: "text",
      content_value:
        "Search tools and job alerts make it easier to follow opportunities that fit your skills and interests.",
    },
    {
      section_key: "value_transparency_title",
      content_type: "text",
      content_value: "Transparency",
    },
    {
      section_key: "value_transparency_body",
      content_type: "text",
      content_value:
        "Clear job details and straightforward application steps help professionals evaluate opportunities and decide what to pursue.",
    },
    {
      section_key: "value_fairness_title",
      content_type: "text",
      content_value: "Fairness",
    },
    {
      section_key: "value_fairness_body",
      content_type: "text",
      content_value:
        "Career opportunities should be accessible to professionals with different backgrounds and experience levels.",
    },
    {
      section_key: "value_innovation_title",
      content_type: "text",
      content_value: "Kenyan-First Innovation",
    },
    {
      section_key: "value_innovation_body",
      content_type: "text",
      content_value:
        "We design career tools for professionals and employers navigating Kenya's job market.",
    },
    {
      section_key: "commitment_title",
      content_type: "text",
      content_value: "What This Means for You",
    },
    {
      section_key: "commitment_seeker",
      content_type: "text",
      content_value:
        "If you're a job seeker: Search opportunities by role, skills, industry, and location, and use free career tools to prepare your applications.",
    },
    {
      section_key: "commitment_employer",
      content_type: "text",
      content_value:
        "If you're an employer: Describe the skills and experience a role needs, then review applications from professionals interested in your opportunity.",
    },
  ],
  contact: [
    {
      section_key: "hero_title",
      content_type: "text",
      content_value: "Contact Us",
      seo_title: "Contact StemBird | Support for Job Seekers and Employers",
      seo_meta_description:
        "Get in touch with StemBird at support@stembird.com or send a message through our contact form.",
      seo_url_slug: "/contact",
      seo_canonical_url: `${SITE_URL}/contact`,
      seo_h1_title: "Contact Us",
    },
    {
      section_key: "hero_subtitle",
      content_type: "text",
      content_value: "We're here to help. Reach out with any questions or concerns.",
    },
    {
      section_key: "form_title",
      content_type: "text",
      content_value: "Send Us a Message",
    },
    {
      section_key: "form_subtitle",
      content_type: "text",
      content_value: "Fill out the form below and we'll get back to you soon.",
    },
    {
      section_key: "form_button",
      content_type: "text",
      content_value: "Send Message",
    },
    {
      section_key: "info_title",
      content_type: "text",
      content_value: "Contact Information",
    },
    {
      section_key: "email_label",
      content_type: "text",
      content_value: "Email",
    },
    {
      section_key: "email_value",
      content_type: "text",
      content_value: "support@stembird.com",
    },
    {
      section_key: "hours_label",
      content_type: "text",
      content_value: "Business Hours",
    },
    {
      section_key: "hours_weekday",
      content_type: "text",
      content_value: "Monday - Friday: 8:00 AM - 6:00 PM",
    },
    {
      section_key: "hours_saturday",
      content_type: "text",
      content_value: "Saturday: 9:00 AM - 2:00 PM",
    },
    {
      section_key: "hours_sunday",
      content_type: "text",
      content_value: "Sunday: Closed",
    },
    {
      section_key: "support_title",
      content_type: "text",
      content_value: "Quick Support",
    },
    {
      section_key: "support_body",
      content_type: "text",
      content_value:
        "Email us anytime — we typically respond within 24 hours during business days.",
    },
    {
      section_key: "faq_title",
      content_type: "text",
      content_value: "FAQ",
    },
    {
      section_key: "faq_body",
      content_type: "text",
      content_value:
        "Before reaching out, check our FAQ section for quick answers to common questions about job postings, applications, and account management.",
    },
  ],
};

export function getMissingDefaultSections(
  pageSlug: string,
  existingKeys: Iterable<string>
): DefaultSection[] {
  const defaults = DEFAULT_PAGE_CONTENT[pageSlug] ?? [];
  const existing = new Set(existingKeys);
  return defaults.filter((section) => !existing.has(section.section_key));
}

export function getPageSeoRow<T extends { section_key: string }>(
  rows: T[]
): T | undefined {
  return rows.find((row) => row.section_key === "hero_title") ?? rows[0];
}

export function toPageContentInserts(pageSlug: string, sections: DefaultSection[]) {
  return sections.map((section) => ({
    page_slug: pageSlug,
    section_key: section.section_key,
    content_type: section.content_type,
    content_value: section.content_value,
    metadata: section.metadata ?? {},
    seo_title: section.seo_title ?? null,
    seo_meta_description: section.seo_meta_description ?? null,
    seo_url_slug: section.seo_url_slug ?? null,
    seo_canonical_url: section.seo_canonical_url ?? null,
    seo_h1_title: section.seo_h1_title ?? null,
    seo_index: true,
    seo_follow: true,
  }));
}
