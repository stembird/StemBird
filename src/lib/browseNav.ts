import { Briefcase, Building2, Layers, MapPin } from "lucide-react";
import { SITE_URL } from "@/lib/siteUrl";

/** Shared Browse Jobs menu links for jobs hubs. */
export const browseNavLinks = [
  {
    title: "All jobs",
    href: "/jobs",
    description: "Search and filter every live role",
    icon: Briefcase,
    cmsKey: "nav_browse_all_jobs",
  },
  {
    title: "By industry",
    href: "/jobs/industries",
    description: "See which sectors are hiring now",
    icon: Building2,
    cmsKey: "nav_browse_by_industry",
  },
  {
    title: "By function",
    href: "/jobs/functions",
    description: "Browse jobs by what you do",
    icon: Layers,
    cmsKey: "nav_browse_by_function",
  },
  {
    title: "By county",
    href: "/jobs/counties",
    description: "Find roles across Kenya's 47 counties",
    icon: MapPin,
    cmsKey: "nav_browse_by_county",
  },
] as const;

export { SITE_URL };
