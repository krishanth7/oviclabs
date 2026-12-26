const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (rawSiteUrl || 'https://www.oviclabs.com').replace(
  /\/+$/,
  ''
);

export const SITE_NAME = 'OVIC Labs';

export const DEFAULT_OG_IMAGE = {
  url: '/logo.png',
  width: 500,
  height: 500,
  alt: 'OVIC Labs Logo',
  type: 'image/png',
} as const;
