import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import JsonLd from "@/components/JsonLd";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_KEYWORDS,
  SITE_LANGUAGE,
  SITE_LEGAL_NAME,
  SITE_LOCALE,
  SITE_NAME,
  SITE_SHORT_DESCRIPTION,
  SITE_TAGLINE,
  SITE_TWITTER,
  SITE_URL,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingSiteVerification =
  process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
const yandexSiteVerification =
  process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION?.trim();

const verificationOther: Record<string, string> = {
  ...(bingSiteVerification ? { "msvalidate.01": bingSiteVerification } : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [...SITE_KEYWORDS],
  authors: [{ name: `${SITE_NAME} Engineering`, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_LEGAL_NAME,
  category: "technology",
  classification: "Robotics, Artificial Intelligence, Autonomous Systems",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "x-default": "/",
    },
    types: {
      "text/plain": `${SITE_URL}/llms.txt`,
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleSiteVerification ||
  yandexSiteVerification ||
  Object.keys(verificationOther).length > 0
    ? {
        verification: {
          ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
          ...(yandexSiteVerification ? { yandex: yandexSiteVerification } : {}),
          ...(Object.keys(verificationOther).length > 0
            ? { other: verificationOther }
            : {}),
        },
      }
    : {}),
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/favicon.png", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: SITE_NAME,
    statusBarStyle: "default",
  },
  openGraph: {
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description:
      "Designing dynamic physical architectures and versatile locomotion systems for complex operational environments.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: SITE_LOCALE,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_SHORT_DESCRIPTION,
    site: SITE_TWITTER,
    creator: SITE_TWITTER,
    images: [DEFAULT_OG_IMAGE.url],
  },
  other: {
    rating: "general",
    distribution: "global",
    coverage: "Worldwide",
    target: "all",
    "DC.title": `${SITE_NAME} | ${SITE_TAGLINE}`,
    "DC.creator": SITE_NAME,
    "DC.subject": "Autonomous Systems, Enterprise Robotics, Artificial Intelligence",
    "DC.description": SITE_DESCRIPTION,
    "DC.language": SITE_LANGUAGE,
    "ai-content-declaration": "human-authored",
    "llms-txt": `${SITE_URL}/llms.txt`,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: SITE_LEGAL_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      email: SITE_EMAIL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        caption: `${SITE_NAME} Logo`,
      },
      image: { "@id": `${SITE_URL}/#logo` },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "general inquiries",
          email: SITE_EMAIL,
          url: `${SITE_URL}/contact`,
          availableLanguage: ["English"],
        },
      ],
      knowsAbout: [
        "Autonomous Systems",
        "Advanced Robotics",
        "Last-Mile Delivery Robots",
        "Warehouse Automation",
        "Humanoid Robotics",
        "Cloud Fleet Orchestration",
        "Computer Vision",
        "LiDAR Navigation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: SITE_LANGUAGE,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={SITE_LANGUAGE}
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans">
        <JsonLd data={organizationSchema} />
        <LayoutShell>{children}</LayoutShell>
        <SpeedInsights />
      </body>
    </html>
  );
}
