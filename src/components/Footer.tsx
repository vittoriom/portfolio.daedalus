"use client";

import type { SiteData } from "@/sanity/queries";

export function Footer({ site }: { site: SiteData }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 py-10 flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-8">
        {/* Left: Copyright & Tagline */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-x-8 flex-1 w-full lg:w-auto">
          <p className="type-mono-meta text-[var(--text-primary)]">
            {site.copyright}
          </p>
          <p className="type-mono-meta text-[var(--text-muted)]">
            {site.tagline}
          </p>
        </div>

        {/* Right: Socials + Back to top */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          {site.footerSocials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="type-mono-meta text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors no-underline"
            >
              {s.label}
            </a>
          ))}
          <button
            type="button"
            onClick={scrollToTop}
            className="type-mono-meta text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            BACK TO TOP ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
