import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/data/site";
import { buildSanitySrcSet, optimizeSanityImage } from "@/sanity/image";
import { getFilm, getFilms, getNextFilmFromList } from "@/sanity/queries";
import { VideoInline } from "@/components/VideoInline";
import { StillsGallery } from "@/components/StillsGallery";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const films = await getFilms();
  return films.map((film) => ({ slug: film.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const film = await getFilm(slug);
  if (!film) {
    return { title: `Scene missing · ${SITE.name}` };
  }
  const clientPart = film.client ? ` · ${film.client}` : "";
  return {
    title: `${film.title}${clientPart} (${film.year}) | ${SITE.name}`,
    description: film.logline || `Directed by ${SITE.name}.`,
    openGraph: {
      title: `${film.title} | ${SITE.name}`,
      description: film.logline || `Directed by ${SITE.name}.`,
      images: film.poster
        ? [
            {
              url: optimizeSanityImage(film.poster, {
                width: 1200,
                height: 630,
                fit: "crop",
                quality: 80,
              }),
            },
          ]
        : undefined,
    },
  };
}

export default async function FilmDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const films = await getFilms();
  const film = films.find((f) => f.slug === slug);
  if (!film) notFound();

  const nextFilm = getNextFilmFromList(film.slug, films);

  const metadataCells = [
    { label: "CLIENT", value: film.client || "—" },
    { label: "AGENCY", value: film.agency || "—" },
    { label: "CATEGORY", value: film.category },
    { label: "YEAR", value: String(film.year) },
    { label: "ROLE", value: film.role || "—" },
    { label: "RUNTIME", value: film.runtime || "—" },
  ];

  return (
    <article className="w-full flex flex-col items-center bg-[var(--bg)] pb-24 min-[810px]:pb-36">
      {/* Cinema Video Stage + Title */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-24 flex flex-col items-center gap-8">
        <VideoInline
          title={film.title}
          poster={film.poster}
          videoUrl={film.videoUrl}
          previewClip={film.previewClip}
          aspect={film.aspect}
        />

        <div className="w-full max-w-[1280px] flex flex-col gap-4">
          <h1 className="type-section">{film.title}</h1>
          <div className="flex flex-wrap items-center gap-2 type-mono-meta text-[var(--text-muted)]">
            {film.client && (
              <>
                <span>{film.client}</span>
                <span>·</span>
              </>
            )}
            <span>{film.category}</span>
            {film.runtime && (
              <>
                <span>·</span>
                <span>{film.runtime}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 6-Column Hairline Metadata Grid */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-16 flex flex-col items-center">
        <div className="w-full max-w-[1280px] border border-[var(--border)] bg-[var(--border)] grid grid-cols-2 min-[810px]:grid-cols-3 lg:grid-cols-6 gap-[1px]">
          {metadataCells.map((cell) => (
            <div
              key={cell.label}
              className="bg-[var(--bg)] p-5 min-[810px]:p-6 flex flex-col gap-4"
            >
              <span className="type-mono-meta text-[var(--text-muted)]">
                {cell.label}
              </span>
              <span className="type-mono-nav text-[var(--text-primary)] leading-snug">
                {cell.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Logline */}
      {film.logline && (
        <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-20 min-[810px]:pt-26 flex flex-col items-center text-center">
          <p className="type-body max-w-[640px] text-balance text-[var(--text-primary)]">
            {film.logline}
          </p>
        </section>
      )}

      {/* Stills Gallery */}
      <StillsGallery stills={film.stills} />

      {/* Credits */}
      {film.credits.length > 0 && (
        <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-24 min-[810px]:pt-36 flex flex-col items-center">
          <div className="w-full max-w-[1280px] flex flex-col gap-6">
            <h2 className="type-mono-meta text-[var(--text-muted)]">CREDITS</h2>
            <div className="w-full border-t border-[var(--border)] flex flex-col">
              {film.credits.map((credit, idx) => (
                <div
                  key={`${credit.role}-${idx}`}
                  className="grid grid-cols-2 gap-4 py-4 border-b border-[var(--border)] items-baseline"
                >
                  <span className="type-mono-meta text-[var(--text-muted)]">
                    {credit.role}
                  </span>
                  <span className="type-mono-nav text-[var(--text-primary)]">
                    {credit.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next Film */}
      <section className="w-full max-w-[1440px] px-4 min-[810px]:px-6 pt-24 min-[810px]:pt-36 flex flex-col items-center">
        <Link
          href={`/work/${nextFilm.slug}`}
          className="group w-full max-w-[1280px] border-t border-b border-[var(--border)] py-10 min-[810px]:py-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6 no-underline hover:border-[var(--text-muted)] transition-colors"
        >
          <div className="flex flex-col gap-3">
            <span className="type-mono-meta text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
              NEXT FILM →
            </span>
            <h2 className="type-section text-[var(--text-primary)] group-hover:text-[var(--text-hover)] transition-colors">
              {nextFilm.title}
            </h2>
          </div>

          {nextFilm.poster && (
            <div className="w-full sm:w-56 aspect-[16/9] overflow-hidden bg-[var(--surface)] shrink-0">
              <img
                src={optimizeSanityImage(nextFilm.poster, { width: 640, quality: 78 })}
                srcSet={buildSanitySrcSet(nextFilm.poster, [320, 640], 78)}
                sizes="(min-width: 640px) 224px, 100vw"
                alt={nextFilm.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
              />
            </div>
          )}
        </Link>
      </section>
    </article>
  );
}
