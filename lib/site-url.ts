function siteUrl(): string {
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    'localhost:3000';
  const withProtocol = host.startsWith('http') ? host : `https://${host}`;
  return withProtocol.replace(/\/$/, '');
}

/** Absolute site origin, from Vercel env vars when available. */
export function getSiteUrl(): string {
  return siteUrl();
}
