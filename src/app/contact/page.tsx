import type { Metadata } from 'next';
import ContactPageClient from '@/components/contact/ContactPageClient';
import JsonLd from '@/components/JsonLd';
import { REFERENCE_FAQS } from '@/components/contact/contactConfig';
import {
  DEFAULT_OG_IMAGE,
  SITE_EMAIL,
  SITE_LANGUAGE,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TWITTER,
  SITE_URL,
} from '@/lib/site';

const PAGE_URL = `${SITE_URL}/contact`;
const PAGE_DESCRIPTION =
  'Start a conversation with OVIC Labs regarding our autonomous robotics platforms, enterprise partnerships, media inquiries, or careers.';

export const metadata: Metadata = {
  title: 'Contact',
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact | ${SITE_NAME}`,
    description:
      'Have questions about our robotics platforms, enterprise partnerships, or media inquiries? Connect with OVIC Labs.',
    url: '/contact',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: SITE_LOCALE,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact | ${SITE_NAME}`,
    description:
      'Connect with OVIC Labs regarding autonomous robotics platforms, enterprise partnerships, or media inquiries.',
    site: SITE_TWITTER,
    creator: SITE_TWITTER,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: `Contact | ${SITE_NAME}`,
      description: PAGE_DESCRIPTION,
      inLanguage: SITE_LANGUAGE,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      mainEntity: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        email: SITE_EMAIL,
      },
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
          name: 'Contact',
          item: PAGE_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: REFERENCE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactSchema} />
      <ContactPageClient />
    </>
  );
}
