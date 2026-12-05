/** Apply the shared definition of a currently open job to a Supabase query. */
export function applyLiveJobFilters(
  query: any,
  withListingKind = true,
  now = new Date(),
  additionalOrFilter?: string
) {
  const timestamp = now.toISOString();
  const date = timestamp.slice(0, 10);
  const andFilters = [
    `or(expires_at.is.null,expires_at.gt.${timestamp})`,
    `or(valid_through.is.null,valid_through.gte.${date})`,
  ];
  if (additionalOrFilter) andFilters.push(`or(${additionalOrFilter})`);

  query = query
    .eq("status", "active")
    .or(`and(${andFilters.join(",")})`);

  return withListingKind ? query.eq("listing_kind", "job") : query;
}
