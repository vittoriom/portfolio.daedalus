"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { SiteData } from "@/sanity/queries";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ReelProvider } from "./ReelContext";
import { SmoothScroll } from "./SmoothScroll";

export function SiteShell({
  site,
  children,
}: {
  site: SiteData;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isStudio = pathname.startsWith("/studio");

  if (isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <SmoothScroll />
      <ReelProvider site={site}>
        <Header site={site} />
        <main className="flex-1 flex flex-col w-full">{children}</main>
        <Footer site={site} />
      </ReelProvider>
    </>
  );
}
