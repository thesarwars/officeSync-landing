import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LEGAL_ENTITY, PRODUCT_NAME } from "@/lib/legal";
import { SITE_DESCRIPTION, SITE_OPEN_GRAPH, SITE_TITLE } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Site-wide metadata.
 *
 * Only route-agnostic fields belong here. Nested objects (`openGraph`, `robots`,
 * `alternates`) are inherited whole by every child route that does not redefine them, so a
 * per-route value like `alternates.canonical` or `openGraph.url` set at this level would
 * silently claim that /privacy-policy is the home page. Those belong on the pages.
 */
export const metadata: Metadata = {
  // Lets URL-based fields in this segment and below be written as relative paths.
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    // Applies to child segments only: a page exports `title: "Privacy Policy"` and gets
    // "Privacy Policy · OfficeSyncPro". `title.absolute` opts a page out of the suffix.
    template: `%s · ${PRODUCT_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: PRODUCT_NAME,
  publisher: LEGAL_ENTITY,
  openGraph: { ...SITE_OPEN_GRAPH, title: SITE_TITLE, description: SITE_DESCRIPTION },
  twitter: {
    // `summary` and not `summary_large_image`: there is no card image yet, and the large
    // variant renders an empty frame without one. Switch it over if an `app/opengraph-image`
    // is ever added — the file convention fills in both og:image and twitter:image.
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/** The blue the navbar, the primary buttons and the hero accent all use. */
export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
