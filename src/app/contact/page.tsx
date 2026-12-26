import type { Metadata } from 'next';
import ContactPageClient from '@/components/contact/ContactPageClient';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact | OVIC Labs',
  description:
    'Start a conversation with OVIC Labs regarding our autonomous robotics platforms, enterprise partnerships, media inquiries, or careers.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact | OVIC Labs',
    description:
      'Have questions about our robotics platforms, enterprise partnerships, or media inquiries? Connect with OVIC Labs.',
    url: '/contact',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | OVIC Labs',
    description:
      'Connect with OVIC Labs regarding autonomous robotics platforms, enterprise partnerships, or media inquiries.',
    site: '@oviclabs',
    creator: '@oviclabs',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
