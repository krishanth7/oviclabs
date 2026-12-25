import type { Metadata } from 'next';
import ComingSoon from '@/components/ComingSoon';

export const metadata: Metadata = {
  title: 'OVIC Labs — Launching Soon',
  description: 'OVIC Labs is launching soon.',
};

export default function Home() {
  return <ComingSoon />;
}
