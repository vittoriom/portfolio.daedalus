import type { Metadata } from "next";
import { Big_Shoulders, DM_Mono, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { SiteShell } from "@/components/SiteShell";
import { getSiteSettings } from "@/sanity/queries";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-big-shoulders",
  display: "swap",
  adjustFontFallback: false,
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE.metaTitle,
  description: SITE.metaDescription,
  icons: {
    icon: SITE.favicon,
  },
  openGraph: {
    type: "website",
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    images: [{ url: SITE.ogImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.metaTitle,
    description: SITE.metaDescription,
    images: [SITE.ogImage],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSiteSettings();
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${dmMono.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text-primary)]">
        <SiteShell site={site}>{children}</SiteShell>
      </body>
    </html>
  );
}
