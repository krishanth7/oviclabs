import type { Metadata } from 'next';
import ComingSoon from '@/components/ComingSoon';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'OVIC Labs — Launching Soon',
  description:
    'OVIC Labs is launching soon. Pioneering autonomous technology, enterprise robotics, and intelligent systems.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'OVIC Labs — Launching Soon',
    description:
      'OVIC Labs is launching soon. Pioneering autonomous technology, enterprise robotics, and intelligent systems.',
    url: '/',
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OVIC Labs — Launching Soon',
    description:
      'OVIC Labs is launching soon. Pioneering autonomous technology, enterprise robotics, and intelligent systems.',
    site: '@oviclabs',
    creator: '@oviclabs',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function Home() {
  return <ComingSoon />;
}
