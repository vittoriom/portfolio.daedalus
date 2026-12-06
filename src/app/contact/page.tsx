import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { getSiteSettings } from "@/sanity/queries";
import { EmailCopy } from "@/components/EmailCopy";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Contact · ${SITE.name}`,
  description: `Get in touch with ${SITE.name}.`,
};

export default async function ContactPage() {
  const site = await getSiteSettings();

  return (
    <div className="w-full flex flex-col items-center bg-[var(--bg)]">
      {/* Header + Email Copy */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-28 min-[810px]:pt-32 lg:pt-40 flex flex-col gap-8 min-[810px]:gap-12">
        <h1 className="type-hero">Contact</h1>
        <EmailCopy email={site.contact.email} />
      </section>

      {/* Elsewhere */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 py-[72px] min-[810px]:py-[104px] lg:py-[144px] flex flex-col gap-6">
        <h2 className="type-mono-meta text-[var(--text-muted)]">ELSEWHERE</h2>
        <div className="flex flex-col gap-2 items-start">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="type-card-title text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors no-underline py-1"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
