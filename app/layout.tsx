import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ScrollProgress } from "@/components/shared/scroll-progress";
import { CursorSpotlight } from "@/components/shared/cursor-spotlight";
import { navigationItems } from "@/content/navigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bas Offringa",
  description:
    "Persoonlijke website van Bas Offringa voor zijn website-opdracht en toekomstige afstudeerplek.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[var(--page-background)] text-[var(--page-foreground)] antialiased">
        <ScrollProgress />
        <CursorSpotlight />
        <div className="relative min-h-screen overflow-x-hidden">
          <SiteHeader items={navigationItems} />
          <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
