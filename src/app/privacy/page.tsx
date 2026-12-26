import type { Metadata } from 'next';
import PrivacyPageClient from '@/components/privacy/PrivacyPageClient';
import JsonLd from '@/components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TWITTER,
  SITE_URL,
} from '@/lib/site';

const PAGE_URL = `${SITE_URL}/privacy`;
const PAGE_DESCRIPTION =
  'Official Privacy Policy for OVIC Labs describing how information is handled across the website and inquiry interfaces.';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: `Privacy Policy | ${SITE_NAME}`,
    description:
      'Official Privacy Policy for OVIC Labs covering website inquiries, technical telemetry, AI/robotics disclosures, and privacy rights.',
    url: '/privacy',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: SITE_LOCALE,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: `Privacy Policy | ${SITE_NAME}`,
    description: 'Official Privacy Policy for OVIC Labs.',
    site: SITE_TWITTER,
    creator: SITE_TWITTER,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const privacySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `Privacy Policy | ${SITE_NAME}`,
      description: PAGE_DESCRIPTION,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Privacy Policy',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={privacySchema} />
      <PrivacyPageClient />
    </>
  );
}
