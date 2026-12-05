/*
  Links and image paths typed into /admin end up in href/src attributes.
  Only allow http(s), mailto, tel and relative paths, so a "javascript:" or
  "data:" URL in the content can never run code on the site.
*/
const URL_KEYS = new Set([
  'href', 'url', 'link', 'live', 'repo', 'post', 'resume',
  'github', 'linkedin', 'instagram', 'travelInstagram', 'x',
  'image', 'portrait', 'photo', 'thumb', 'src',
])

export function safeUrl(value) {
  if (typeof value !== 'string') return value
  // browsers ignore whitespace/control chars inside a scheme ("java\tscript:"), so do we
  // eslint-disable-next-line no-control-regex
  const scheme = value.replace(/[\u0000-\u0020\u007f]/g, '').match(/^([a-z][a-z0-9+.-]*):/i)
  if (scheme && !/^(https?|mailto|tel)$/i.test(scheme[1])) return ''
  return value
}

/** Returns a copy of the content with every URL-like field passed through safeUrl. */
export function cleanUrls(node) {
  if (Array.isArray(node)) return node.map(cleanUrls)
  if (!node || typeof node !== 'object') return node
  return Object.fromEntries(
    Object.entries(node).map(([k, v]) => [k, URL_KEYS.has(k) && typeof v === 'string' ? safeUrl(v) : cleanUrls(v)]),
  )
}
