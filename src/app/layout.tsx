import type { Metadata } from "next";
import { Bebas_Neue, Big_Shoulders, DM_Mono, Inter } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { SiteShell } from "@/components/SiteShell";
import { getFilms, getSiteSettings } from "@/sanity/queries";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas-neue",
  display: "swap",
});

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

export async function generateMetadata(): Promise<Metadata> {
  const [site, films] = await Promise.all([getSiteSettings(), getFilms()]);
  const isDefaultOg = site.ogImage === SITE.ogImage;
  const shareImage =
    !isDefaultOg
      ? site.ogImage
      : films[0]?.poster || site.heroPoster || site.ogImage;
  const title = `${site.name} · Independent Filmmaker`;
  const description = site.statement || SITE.metaDescription;

  return {
    title,
    description,
    icons: {
      icon: SITE.favicon,
    },
    openGraph: {
      type: "website",
      title,
      description,
      images: [{ url: shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSiteSettings();
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${bigShoulders.variable} ${dmMono.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text-primary)]">
        <SiteShell site={site}>{children}</SiteShell>
      </body>
    </html>
  );
}
