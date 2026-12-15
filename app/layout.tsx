import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

const roboto = localFont({
  src: "../public/fonts/roboto-latin.woff2",
  variable: "--font-roboto",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const pagesBasePath = process.env.GITHUB_PAGES === "true" ? "/ttjproclean-" : "";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "TTJ Neat Pro | Thoughtful Cleaning in Bellevue & Seattle",
    template: "%s | TTJ Neat Pro",
  },
  description: site.description,
  applicationName: site.displayName,
  keywords: [
    "Bellevue house cleaning",
    "Seattle house cleaning",
    "eco-friendly cleaning Bellevue",
    "home cleaning service Bellevue",
    "deep cleaning Bellevue",
    "move out cleaning Bellevue",
    "office cleaning Bellevue",
    "Eastside cleaning service",
    "TTJ Neat Pro",
  ],
  authors: [{ name: site.displayName }],
  creator: site.displayName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.displayName,
    title: "TTJ Neat Pro | Where cleaning meets care",
    description: site.description,
    images: [
      {
        url: "/images/clean-kitchen.jpg",
        width: 1600,
        height: 1100,
        alt: "A clean, bright kitchen cared for by TTJ Neat Pro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TTJ Neat Pro | Where cleaning meets care",
    description: site.description,
    images: ["/images/clean-kitchen.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: `${pagesBasePath}/icon.svg`,
        type: "image/svg+xml",
      },
      {
        url: `${pagesBasePath}/icon-192.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: `${pagesBasePath}/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: `${pagesBasePath}/apple-icon.png`,
  },
};

export const viewport: Viewport = {
  themeColor: "#041f20",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
