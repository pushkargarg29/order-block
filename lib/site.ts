export function getSiteUrl() {
  const value = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000')
  ).replace(/\/$/, '');
  let url: URL;
  try { url = new URL(value); } catch { throw new Error('NEXT_PUBLIC_SITE_URL must be an absolute URL.'); }
  if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) throw new Error('NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.');
  if (process.env.NODE_ENV === 'production' && url.protocol !== 'https:' && url.hostname !== 'localhost') {
    throw new Error('NEXT_PUBLIC_SITE_URL must use HTTPS in production.');
  }
  return value;
}
