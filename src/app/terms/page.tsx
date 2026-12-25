import type { Metadata } from 'next';
import TermsPageClient from '@/components/terms/TermsPageClient';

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
    siteName: 'OVIC Labs',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service | OVIC Labs',
    description: 'Official Terms of Service for OVIC Labs.',
  },
};

export default function TermsPage() {
  return <TermsPageClient />;
}
