import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/site/footer";
import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { Navbar } from "@/components/site/navbar";
import { siteConfig } from "@/lib/constants";
import { getLocalBusinessSchema } from "@/lib/schema";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Bold, geometric display face for headings — CLAUDE.md calls for "bold,
// blocky sans-serif for headings"; Space Grotesk's squared terminals read
// as sturdy/architectural (apt for a trades brand) without being generic.
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      {/* pb-16 reserves room for the fixed MobileActionBar, which only exists
          below sm — without it the bar would sit over the footer. */}
      <body className="flex min-h-full flex-col pb-16 sm:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getLocalBusinessSchema()),
          }}
        />
        {/* First thing in the tab order: lets keyboard and screen-reader users
            skip the header on every page instead of tabbing through it. */}
        {/* Parked above the viewport rather than hidden with `sr-only`:
            Tailwind v4's `not-sr-only` doesn't clear the `clip-path` that
            `sr-only` sets, so the usual `sr-only focus:not-sr-only` pairing
            leaves the link clipped to 1px even while focused. */}
        <a
          href="#main-content"
          className="fixed top-0 left-3 z-50 -translate-y-full rounded-b-md bg-brand-navy px-4 py-2 text-sm font-medium text-white transition-transform duration-150 focus:translate-y-0 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
