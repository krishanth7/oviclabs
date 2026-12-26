import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: "OVIC Labs | Autonomous Systems & Advanced Robotics",
  description:
    "Pioneering the future of advanced robotic mobility, fail-safe security systems, and global fleet orchestration platforms.",
  keywords: [
    "OVIC Labs",
    "Robotics",
    "Autonomous Navigation",
    "Fleet Orchestration",
    "Enterprise Robotics",
    "Artificial Intelligence",
    "Mobility Engineering",
  ],
  authors: [{ name: "OVIC Labs Engineering", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: "OVIC Labs International",
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "OVIC Labs | Autonomous Systems & Advanced Robotics",
    description:
      "Designing dynamic physical architectures and versatile locomotion systems for complex operational environments.",
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OVIC Labs | Autonomous Systems & Advanced Robotics",
    description: "Pioneering next-generation enterprise-grade robotic systems.",
    site: "@oviclabs",
    creator: "@oviclabs",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-neutral-900 flex flex-col font-sans">
        <LayoutShell>{children}</LayoutShell>
        <SpeedInsights />
      </body>
    </html>
  );
}
