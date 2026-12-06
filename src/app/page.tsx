import Link from "next/link";
import { getFilms, getSiteSettings } from "@/sanity/queries";
import { HeroReel } from "@/components/HeroReel";
import { FilmTile } from "@/components/FilmTile";

export const revalidate = 3600;

export default async function HomePage() {
  const [films, site] = await Promise.all([getFilms(), getSiteSettings()]);
  const featured = films.filter((f) => f.featured);
  const row1 = featured.slice(0, 1);
  const row2 = featured.slice(1, 3);
  const row3 = featured.slice(3, 6);

  return (
    <div className="w-full flex flex-col items-center bg-[var(--bg)]">
      {/* Full-bleed Showreel Hero */}
      <HeroReel site={site} />

      {/* Director Statement */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-[72px] min-[810px]:pt-[104px] lg:pt-[144px] flex flex-col items-center text-center gap-6">
        <p className="type-body max-w-[640px] text-balance text-[var(--text-primary)]">
          {site.statement}
        </p>
        <p className="type-mono-meta text-[var(--text-muted)]">
          {site.disciplines}
        </p>
      </section>

      {/* Selected Work — 1 -> 2 -> 3 Editorial Grid */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-[72px] min-[810px]:pt-[104px] lg:pt-[144px] pb-24 min-[810px]:pb-36 flex flex-col gap-8">
        <div className="w-full flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <h2 className="type-mono-meta text-[var(--text-muted)]">
            SELECTED WORK
          </h2>
          <Link
            href="/work"
            className="type-mono-nav text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors no-underline"
          >
            ALL WORK ({String(films.length).padStart(2, "0")}) →
          </Link>
        </div>

        <div className="flex flex-col gap-12">
          {/* Row 1: 1-column feature */}
          {row1.length > 0 && (
            <div className="grid grid-cols-1 gap-x-4 gap-y-12">
              {row1.map((film) => (
                <FilmTile key={film.slug} film={film} wide />
              ))}
            </div>
          )}

          {/* Row 2: 2-column grid */}
          {row2.length > 0 && (
            <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-x-4 gap-y-12">
              {row2.map((film) => (
                <FilmTile key={film.slug} film={film} />
              ))}
            </div>
          )}

          {/* Row 3: 3-column on desktop, 1-column on tablet & mobile */}
          {row3.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-4 gap-y-12">
              {row3.map((film) => (
                <FilmTile key={film.slug} film={film} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
