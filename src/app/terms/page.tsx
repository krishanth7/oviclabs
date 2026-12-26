import type { Metadata } from 'next';
import TermsPageClient from '@/components/terms/TermsPageClient';
import JsonLd from '@/components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TWITTER,
  SITE_URL,
} from '@/lib/site';

const PAGE_URL = `${SITE_URL}/terms`;
const PAGE_DESCRIPTION =
  'Official Terms of Service for OVIC Labs governing access to and use of the website and publicly available informational materials.';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: `Terms of Service | ${SITE_NAME}`,
    description:
      'Official Terms of Service for OVIC Labs governing website access, intellectual property, and informational disclosures.',
    url: '/terms',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: SITE_LOCALE,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: `Terms of Service | ${SITE_NAME}`,
    description: 'Official Terms of Service for OVIC Labs.',
    site: SITE_TWITTER,
    creator: SITE_TWITTER,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const termsSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `Terms of Service | ${SITE_NAME}`,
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
          name: 'Terms of Service',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function TermsPage() {
  return (
    <>
      <JsonLd data={termsSchema} />
      <TermsPageClient />
    </>
  );
}
