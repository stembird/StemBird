import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseAnonKey, getSupabaseUrl } from "@/lib/supabaseEnv";
import {
  buildCareerPathFilter,
  CAREER_PATH_CATEGORIES,
  type CareerPathCategorySlug,
} from "@/lib/careerPathCategories";
import { isMissingListingKindColumnError } from "@/lib/listingKind";
import { applyLiveJobFilters } from "@/lib/liveJobFilters";

const supabase = createClient(getSupabaseUrl(), getSupabaseAnonKey());

export type CareerPathCount = {
  slug: CareerPathCategorySlug;
  count: number | null;
};

async function countLiveJobs(slug: CareerPathCategorySlug): Promise<number | null> {
  const categoryFilter = buildCareerPathFilter(slug);
  if (!categoryFilter) return null;

  try {
    const run = (withListingKind: boolean) =>
      applyLiveJobFilters(
        supabase.from("jobs").select("id", { count: "exact", head: true }),
        withListingKind,
        new Date(),
        categoryFilter
      );

    let { count, error } = await run(true);
    if (error && isMissingListingKindColumnError(error)) {
      ({ count, error } = await run(false));
    }

    if (error) {
      console.error(`Failed to count live jobs for career path "${slug}":`, error);
      return null;
    }
    return count ?? 0;
  } catch (error) {
    console.error(`Failed to count live jobs for career path "${slug}":`, error);
    return null;
  }
}

export const getCareerPathCounts: () => Promise<CareerPathCount[]> = cache(
  async () =>
    Promise.all(
      CAREER_PATH_CATEGORIES.map(async ({ slug }) => ({
        slug,
        count: await countLiveJobs(slug),
      }))
    )
);
