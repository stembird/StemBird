import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { SITE_URL } from "@/lib/siteUrl";
import { getSupabaseAnonKey, getSupabaseUrl } from "@/lib/supabaseEnv";

// Regenerate hourly so newly published jobs/companies/posts appear without a rebuild.
export const revalidate = 3600;

type SitemapEntry = MetadataRoute.Sitemap[number];

const STATIC_ENTRIES: Array<{ path: string; priority: number; changeFrequency: SitemapEntry["changeFrequency"] }> = [
  { path: "/", priority: 1.0, changeFrequency: "daily" },
  { path: "/jobs", priority: 0.9, changeFrequency: "daily" },
  { path: "/scholarships", priority: 0.9, changeFrequency: "daily" },
  { path: "/companies", priority: 0.8, changeFrequency: "daily" },
  { path: "/companies/industry/all", priority: 0.7, changeFrequency: "daily" },
  { path: "/jobs/industries", priority: 0.8, changeFrequency: "daily" },
  { path: "/jobs/functions", priority: 0.8, changeFrequency: "daily" },
  { path: "/jobs/counties", priority: 0.8, changeFrequency: "daily" },
  { path: "/blog", priority: 0.8, changeFrequency: "daily" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/mission", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  { path: "/advertise", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/toolkit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/newsletter", priority: 0.5, changeFrequency: "monthly" },
  { path: "/job-alerts", priority: 0.6, changeFrequency: "monthly" },
  { path: "/services/cv", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/cover-letter", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/linkedin", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
];

function toSlug(name: string): string {
  return String(name || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function fetchAllPaginated<T>(
  supabase: any,
  select: string,
  table: string,
  order: string,
  filter?: [string, string],
): Promise<T[]> {
  const rows: T[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    let query = supabase
      .from(table)
      .select(select)
      .order(order, { ascending: false })
      .range(from, from + pageSize - 1);
    if (filter) query = query.eq(filter[0], filter[1]);
    const { data, error } = await query;
    if (error) throw error;
    if (!data || data.length === 0) break;
    rows.push(...(data as T[]));
    if (data.length < pageSize) break;
  }
  return rows;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_ENTRIES.map((s) => ({
    url: s.path === "/" ? SITE_URL : `${SITE_URL}${s.path}`,
    changeFrequency: s.changeFrequency,
    priority: s.priority,
  }));

  try {
    const supabase = createClient(getSupabaseUrl(), getSupabaseAnonKey());

    // Active jobs & scholarships
    try {
      const jobs = await fetchAllPaginated<{ id: string; job_slug: string | null; updated_at: string | null; listing_kind: string | null }>(
        supabase,
        "id, job_slug, updated_at, listing_kind",
        "jobs",
        "updated_at",
        ["status", "active"],
      );
      for (const job of jobs) {
        const isScholarship = job.listing_kind === "scholarship";
        entries.push({
          url: `${SITE_URL}/${isScholarship ? "scholarships" : "jobs"}/${job.job_slug || job.id}`,
          lastModified: job.updated_at || undefined,
          changeFrequency: "daily",
          priority: 0.8,
        });
      }
    } catch (err) {
      console.error("[sitemap] jobs:", err instanceof Error ? err.message : err);
    }

    // Public company profiles
    try {
      const companies = await fetchAllPaginated<{ id: string; updated_at: string | null }>(
        supabase,
        "id, updated_at",
        "companies",
        "updated_at",
      );
      for (const company of companies) {
        entries.push({
          url: `${SITE_URL}/companies/${company.id}`,
          lastModified: company.updated_at || undefined,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    } catch (err) {
      console.error("[sitemap] companies:", err instanceof Error ? err.message : err);
    }

    // Industry pages
    try {
      const { data: industries, error } = await supabase.from("industries").select("name").order("name");
      if (error) throw error;
      for (const industry of industries || []) {
        const slug = toSlug((industry as { name: string }).name);
        if (!slug) continue;
        entries.push({
          url: `${SITE_URL}/companies/industry/${slug}`,
          changeFrequency: "daily",
          priority: 0.7,
        });
      }
    } catch (err) {
      console.error("[sitemap] industries:", err instanceof Error ? err.message : err);
    }

    // Published blog posts
    try {
      const posts = await fetchAllPaginated<{ slug: string | null; updated_at: string | null }>(
        supabase,
        "slug, updated_at",
        "blog_posts",
        "updated_at",
        ["status", "published"],
      );
      for (const post of posts) {
        if (!post.slug) continue;
        entries.push({
          url: `${SITE_URL}/blog/${post.slug}`,
          lastModified: post.updated_at || undefined,
          changeFrequency: "weekly",
          priority: 0.7,
        });
      }
    } catch (err) {
      console.error("[sitemap] blog:", err instanceof Error ? err.message : err);
    }
  } catch (err) {
    console.error("[sitemap] supabase unavailable:", err instanceof Error ? err.message : err);
  }

  return entries;
}
