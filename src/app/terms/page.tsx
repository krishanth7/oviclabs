import type { Metadata } from 'next';
import TermsPageClient from '@/components/terms/TermsPageClient';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service | OVIC Labs',
  description:
    'Official Terms of Service for OVIC Labs governing access to and use of the website and publicly available informational materials.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms of Service | OVIC Labs',
    description:
      'Official Terms of Service for OVIC Labs governing website access, intellectual property, and informational disclosures.',
    url: '/terms',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service | OVIC Labs',
    description: 'Official Terms of Service for OVIC Labs.',
    site: '@oviclabs',
    creator: '@oviclabs',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function TermsPage() {
  return <TermsPageClient />;
}
