"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Film } from "@/data/films";
import { buildSanitySrcSet, optimizeSanityImage } from "@/sanity/image";

interface FilmTileProps {
  film: Film;
  wide?: boolean;
}

export function FilmTile({ film, wide = false }: FilmTileProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const video = videoRef.current;
    if (!shouldLoadVideo || !video) return;
    if (hovered) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [hovered, shouldLoadVideo]);

  const handleMouseEnter = () => {
    setHovered(true);
    if (!film.previewClip || shouldLoadVideo) return;

    const supportsHover =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (supportsHover) {
      setShouldLoadVideo(true);
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const metaParts = [film.client, film.category, String(film.year)].filter(
    Boolean
  );

  const posterSrc = optimizeSanityImage(film.poster, {
    width: wide ? 1440 : 960,
    quality: 78,
  });
  const posterSrcSet = buildSanitySrcSet(
    film.poster,
    wide ? [640, 1024, 1440, 1920] : [480, 800, 1200],
    78
  );
  const posterSizes = wide
    ? "(min-width: 1440px) 1392px, 100vw"
    : "(min-width: 1024px) 48vw, (min-width: 810px) 50vw, 100vw";

  const showVideo = hovered && videoReady && Boolean(film.previewClip);

  return (
    <Link
      href={`/work/${film.slug}`}
      className="group block w-full no-underline"
    >
      {/* Video / Poster Frame */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        className={`relative w-full overflow-hidden bg-[var(--surface)] lg:cursor-none ${
          wide ? "aspect-[16/9] md:aspect-[2.39/1]" : "aspect-[16/9]"
        }`}
      >
        {/* Poster */}
        {film.poster && (
          <img
            src={posterSrc}
            srcSet={posterSrcSet}
            sizes={posterSizes}
            alt={film.posterAlt || film.title}
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              showVideo ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        {/* Hover Preview Clip — mounted lazily on first desktop hover */}
        {film.previewClip && shouldLoadVideo && (
          <video
            ref={videoRef}
            src={film.previewClip}
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
              showVideo ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          />
        )}

        {/* Subtle bottom vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-300" />

        {/* Custom Desktop PLAY Cursor */}
        <div
          aria-hidden="true"
          className={`hidden lg:flex pointer-events-none absolute z-10 items-center justify-center w-16 h-16 rounded-full bg-[var(--text-primary)] text-[var(--bg)] type-mono-meta text-[11px] font-medium transition-opacity duration-150 -translate-x-1/2 -translate-y-1/2 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
          style={{
            left: `${cursor.x}px`,
            top: `${cursor.y}px`,
          }}
        >
          PLAY
        </div>
      </div>

      {/* Caption Row */}
      <div className="pt-3.5 flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="type-card-title text-[var(--text-primary)] group-hover:text-[var(--text-hover)] transition-colors">
            {film.title}
          </h3>
          {film.runtime && (
            <span className="type-mono-meta text-[var(--text-muted)] shrink-0">
              {film.runtime}
            </span>
          )}
        </div>
        <p className="type-mono-meta text-[var(--text-muted)]">
          {metaParts.join(" · ")}
        </p>
      </div>
    </Link>
  );
}
