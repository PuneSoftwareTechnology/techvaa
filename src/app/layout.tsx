import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { connection } from "next/server";
import { SITE, buildNavItems, type NavItem } from "@/constants/site";
import { navMenuService } from "@/services/nav-menu.service";
import { Providers } from "@/providers";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ContactBandGate } from "@/components/layout/contact-band-gate";
import { FloatingContact } from "@/components/layout/floating-contact";
import { FloatingEnquiry } from "@/components/layout/floating-enquiry";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/jsonld";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { MicrosoftClarity } from "@/components/analytics/clarity";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import { WebVitals } from "@/components/analytics/web-vitals";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  formatDetection: { telephone: true, email: true },
  // Search-engine ownership verification. Each entry is emitted only when its
  // env var is set, so unconfigured environments stay clean.
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
      : {}),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? {
          other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION },
        }
      : {}),
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
  },
  twitter: { card: "summary_large_image" },
};

/**
 * Header "Courses" dropdown links, edited in the admin (Manage → Main Menu).
 * A DB failure degrades to a plain "Courses" link instead of a 500 on every
 * page.
 */
async function getCourseLinks(): Promise<NavItem[]> {
  try {
    return await navMenuService.getCourseLinks();
  } catch (error) {
    console.error("[layout] failed to load the main menu:", error);
    return [];
  }
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Render at request time on every route. The menu is admin-editable, so
  // pages that would otherwise be prerendered (terms, privacy, contact) must
  // not freeze a build-time copy of it. The DB read is cached (data-cache.ts).
  await connection();
  const navItems = buildNavItems(await getCourseLinks());

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-foreground"
          >
            Skip to content
          </a>
          <Header navItems={navItems} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <ContactBandGate />
          <Footer />
          <FloatingContact />
          <FloatingEnquiry />
        </Providers>
        {/* Analytics load for every visitor — no cookie banner (client
            request). Each renders nothing unless its env var is set. */}
        <GoogleAnalytics />
        <MicrosoftClarity />
        <MetaPixel />
        <WebVitals />
      </body>
    </html>
  );
}
