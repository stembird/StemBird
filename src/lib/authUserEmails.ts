import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * `user_profiles` has no email column — the address lives on `auth.users`.
 * Resolve emails for the given user ids through the Auth admin API
 * (paginating listUsers until every id is found or the list ends).
 */
export async function getAuthEmailMap(
  supabase: SupabaseClient,
  userIds: string[]
): Promise<Map<string, string>> {
  const wanted = new Set(userIds.filter(Boolean));
  const map = new Map<string, string>();
  if (wanted.size === 0) return map;

  const perPage = 1000;
  for (let page = 1; map.size < wanted.size; page++) {
    const { data, error } = await supabase.auth.admin.listUsers({ page, perPage });
    if (error || !data?.users?.length) break;
    for (const u of data.users) {
      if (u.email && wanted.has(u.id)) map.set(u.id, u.email);
    }
    if (data.users.length < perPage) break;
  }
  return map;
}
