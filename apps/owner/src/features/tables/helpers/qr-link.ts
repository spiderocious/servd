/** Split a table's short link into its fixed host part and the code/slug: "https://getservd.io/m/t8-x" →
 * { domain: "getservd.io/m", code: "t8-x" }. */
export function splitQrUrl(url: string): { domain: string; code: string } {
  const clean = url.replace(/^https?:\/\//, '')
  const i = clean.lastIndexOf('/')
  if (i < 0) return { domain: clean, code: '' }
  return { domain: clean.slice(0, i), code: clean.slice(i + 1) }
}

/** The link as printed under the code: no scheme — "getservd.io/m/peppersoup-t08". */
export function displayLink(url: string): string {
  return url.replace(/^https?:\/\//, '')
}
