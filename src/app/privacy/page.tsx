import type { Metadata } from 'next';
import PrivacyPageClient from '@/components/privacy/PrivacyPageClient';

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
    siteName: 'OVIC Labs',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy | OVIC Labs',
    description: 'Official Privacy Policy for OVIC Labs.',
  },
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
