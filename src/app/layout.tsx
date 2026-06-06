import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

import InstallPrompt from "@/components/InstallPrompt";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/AdminHubLoader";
import ChatWidget from "@/components/ChatWidget";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";

import { AccessibilityProvider } from "@/context/accessibility-context";
import { LanguageProvider } from "@/context/language-context";
import { PreferencesProvider } from "@/context/preferences-context";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Accessibility-First PWA Showcase",
    template: "%s | Accessibility-First PWA Showcase",
  },
  description:
    "A polished accessibility-first Progressive Web App demonstrating cognitive accessibility, neurodivergent-friendly UX, preference persistence, language switching, and calm design principles.",
  applicationName: "Accessibility-First PWA Showcase",
  keywords: [
    "Accessibility",
    "WCAG",
    "Accessibility First",
    "Neurodivergent UX",
    "Calm Mode",
    "PWA",
    "Inclusive Design",
    "Language Switching",
    "Accessibility Preferences",
    "Keyboard Navigation",
    "Reduced Motion",
  ],
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Accessibility-First PWA Showcase",
    description:
      "A practical demonstration of accessible design, persistent user preferences, calm interfaces, and inclusive user experience patterns.",
    siteName: "Accessibility-First PWA Showcase",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafaf8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={inter.variable}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased"
      >
        <Loader />

        <AnalyticsProvider>
          <PreferencesProvider>
            <LanguageProvider>
              <AccessibilityProvider>

                {/* Skip Links */}
                <a href="#main-content" className="skip-link">
                  Skip to Content
                </a>

                <a href="#site-navigation" className="skip-link">
                  Skip to Navigation
                </a>

                <div className="flex min-h-screen flex-col">
                  {/* Header */}
                  <div className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md">
                    <div id="site-navigation">
                      <Header />
                    </div>
                  </div>

                  {/* Main */}
                  <main id="main-content" className="flex-1" tabIndex={-1}>
                    {children}
                  </main>

                  <Footer />
                </div>

                {/* App utilities */}
                <ServiceWorkerRegister />
                <InstallPrompt />
                <ChatWidget />

                {/* Analytics */}
                <Analytics />
                <SpeedInsights />

              </AccessibilityProvider>
            </LanguageProvider>
          </PreferencesProvider>
        </AnalyticsProvider>
      </body>
    </html>
  );
}