import type { Metadata } from 'next';
import ContactPageClient from '@/components/contact/ContactPageClient';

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
    siteName: 'OVIC Labs',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | OVIC Labs',
    description:
      'Connect with OVIC Labs regarding autonomous robotics platforms, enterprise partnerships, or media inquiries.',
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
