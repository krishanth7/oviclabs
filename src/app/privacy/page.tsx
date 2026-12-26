import type { Metadata } from 'next';
import PrivacyPageClient from '@/components/privacy/PrivacyPageClient';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | OVIC Labs',
  description:
    'Official Privacy Policy for OVIC Labs describing how information is handled across the website and inquiry interfaces.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | OVIC Labs',
    description:
      'Official Privacy Policy for OVIC Labs covering website inquiries, technical telemetry, AI/robotics disclosures, and privacy rights.',
    url: '/privacy',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | OVIC Labs',
    description: 'Official Privacy Policy for OVIC Labs.',
    site: '@oviclabs',
    creator: '@oviclabs',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
