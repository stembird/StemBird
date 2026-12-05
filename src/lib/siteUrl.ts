const CANONICAL_SITE_URL = 'https://stembird.com'
const RETIRED_SITE_HOSTS = new Set(['careersasa.co.ke', 'www.careersasa.co.ke'])

export function resolveSiteUrl(configuredUrl?: string | null): string {
  const value = configuredUrl?.trim().replace(/\/+$/, '')
  if (!value) return CANONICAL_SITE_URL

  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error(`Invalid site URL: ${configuredUrl}`)
  }

  if (!RETIRED_SITE_HOSTS.has(url.hostname.toLowerCase())) return value

  const path = url.pathname === '/' ? '' : url.pathname
  return `${CANONICAL_SITE_URL}${path}${url.search}${url.hash}`
}

export const SITE_URL = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL,
)
