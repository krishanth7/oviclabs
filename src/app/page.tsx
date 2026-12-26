import type { Metadata } from 'next';
import ComingSoon from '@/components/ComingSoon';
import JsonLd from '@/components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TWITTER,
  SITE_URL,
} from '@/lib/site';

const PAGE_TITLE = `${SITE_NAME} — Launching Soon`;
const PAGE_DESCRIPTION =
  'OVIC Labs is launching soon. Pioneering autonomous technology, enterprise robotics, last-mile delivery systems, and intelligent fleet orchestration.';

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: '/',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: SITE_LOCALE,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    site: SITE_TWITTER,
    creator: SITE_TWITTER,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  inLanguage: SITE_LANGUAGE,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': `${SITE_URL}/#organization` },
  primaryImageOfPage: { '@id': `${SITE_URL}/#logo` },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homePageSchema} />
      <ComingSoon />
    </>
  );
}
