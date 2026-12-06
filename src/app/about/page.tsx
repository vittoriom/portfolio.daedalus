import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { buildSanitySrcSet, optimizeSanityImage } from "@/sanity/image";
import { getSiteSettings } from "@/sanity/queries";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `About · ${SITE.name}`,
  description: SITE.about.biography,
};

export default async function AboutPage() {
  const site = await getSiteSettings();

  return (
    <div className="w-full flex flex-col items-center bg-[var(--bg)] pb-24 min-[810px]:pb-36">
      {/* 2.39:1 Cinema Hero */}
      <section className="relative w-full aspect-[16/10] min-[810px]:aspect-[2.39/1] bg-black overflow-hidden flex flex-col justify-end">
        <img
          src={optimizeSanityImage(site.about.heroImage, { width: 1600, quality: 80 })}
          srcSet={buildSanitySrcSet(site.about.heroImage, [640, 1024, 1440, 1920], 80)}
          sizes="100vw"
          alt={site.name}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 11, 11, 0) 0%, rgba(11, 11, 11, 0.6) 50%, rgba(11, 11, 11, 0.88) 100%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 min-[810px]:px-6 pb-8 min-[810px]:pb-14 flex flex-col gap-4">
          <h1 className="type-hero">About</h1>
          <p className="type-mono-meta text-[var(--text-muted)]">
            {site.about.subtitle}
          </p>
        </div>
      </section>

      {/* Biography */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-[72px] min-[810px]:pt-[104px] lg:pt-[144px] flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12 border-t border-[var(--border)] pt-8">
          <h2 className="type-mono-meta text-[var(--text-muted)]">BIOGRAPHY</h2>
          <p className="type-body max-w-[680px] whitespace-pre-line text-[var(--text-primary)]">
            {site.about.biography}
          </p>
        </div>
      </section>

      {/* Equipment */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-16 min-[810px]:pt-24 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12 border-t border-[var(--border)] pt-8">
          <h2 className="type-mono-meta text-[var(--text-muted)]">EQUIPMENT</h2>
          <p className="type-body max-w-[680px] whitespace-pre-line text-[var(--text-primary)]">
            {site.about.equipment}
          </p>
        </div>
      </section>

      {/* Workflow */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-16 min-[810px]:pt-24 flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 lg:gap-12 border-t border-[var(--border)] pt-8">
          <h2 className="type-mono-meta text-[var(--text-muted)]">WORKFLOW</h2>
          <p className="type-body max-w-[680px] whitespace-pre-line text-[var(--text-primary)]">
            {site.about.workflow}
          </p>
        </div>
      </section>
    </div>
  );
}
