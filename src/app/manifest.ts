import type { MetadataRoute } from 'next';
import {
  SITE_DESCRIPTION,
  SITE_LANGUAGE,
  SITE_NAME,
  SITE_SHORT_DESCRIPTION,
} from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} | Autonomous Systems & Advanced Robotics`,
    short_name: SITE_NAME,
    description: SITE_SHORT_DESCRIPTION || SITE_DESCRIPTION,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    lang: SITE_LANGUAGE,
    categories: ['technology', 'robotics', 'business'],
    icons: [
      {
        src: '/favicon.png',
        sizes: 'any',
        type: 'image/png',
      },
      {
        src: '/logo.png',
        sizes: '500x500',
        type: 'image/png',
      },
    ],
  };
}
