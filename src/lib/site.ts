const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (rawSiteUrl || 'https://www.oviclabs.com').replace(
  /\/+$/,
  ''
);

export const SITE_NAME = 'OVIC Labs';
export const SITE_LEGAL_NAME = 'OVIC Labs';
export const SITE_TAGLINE = 'Autonomous Systems & Advanced Robotics';
export const SITE_DESCRIPTION =
  'Pioneering the future of advanced robotic mobility, autonomous navigation, fail-safe security systems, and global fleet orchestration platforms.';
export const SITE_SHORT_DESCRIPTION =
  'Autonomous robotics, enterprise logistics platforms, warehouse automation, and AI-driven fleet orchestration.';
export const SITE_EMAIL = 'contact@oviclabs.com';
export const SITE_TWITTER = '@oviclabs';
export const SITE_LOCALE = 'en_US';
export const SITE_LANGUAGE = 'en';

export const DEFAULT_OG_IMAGE = {
  url: '/logo.png',
  width: 500,
  height: 500,
  alt: 'OVIC Labs Logo',
  type: 'image/png',
} as const;

export const SITE_KEYWORDS = [
  'OVIC Labs',
  'Robotics',
  'Autonomous Systems',
  'Autonomous Navigation',
  'Fleet Orchestration',
  'Enterprise Robotics',
  'Last-Mile Delivery Robots',
  'Warehouse Automation',
  'Humanoid Robotics',
  'Cloud Robotics',
  'Artificial Intelligence',
  'Mobility Engineering',
  'LiDAR Robotics',
  'Computer Vision Robotics',
] as const;

export const SITE_ROUTES = [
  {
    path: '/',
    changeFrequency: 'weekly' as const,
    priority: 1.0,
  },
  {
    path: '/contact',
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  },
  {
    path: '/privacy',
    changeFrequency: 'yearly' as const,
    priority: 0.4,
  },
  {
    path: '/terms',
    changeFrequency: 'yearly' as const,
    priority: 0.4,
  },
] as const;
