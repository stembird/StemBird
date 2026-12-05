const CANONICAL_SITE_URL = 'https://stembird.com'

export function resolveSiteUrl(configuredUrl?: string | null): string {
  const value = configuredUrl?.trim().replace(/\/+$/, '')
  if (!value) return CANONICAL_SITE_URL

  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new Error(`Invalid site URL: ${configuredUrl}`)
  }

  if (['localhost', '127.0.0.1', '::1'].includes(url.hostname.toLowerCase())) {
    return value
  }

  const path = url.pathname === '/' ? '' : url.pathname
  return `${CANONICAL_SITE_URL}${path}${url.search}${url.hash}`
}

export const SITE_URL = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL,
)
