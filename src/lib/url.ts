/** Prefix an internal path with the configured base (needed for GitHub Pages project sites). */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function absUrl(path = '/'): string {
  return new URL(url(path), import.meta.env.SITE).href;
}
