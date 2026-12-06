"use client";

import { useEffect, useState } from "react";
import type { FilmStill } from "@/data/films";
import { buildSanitySrcSet, optimizeSanityImage } from "@/sanity/image";

interface StillsGalleryProps {
  stills: FilmStill[];
}

export function StillsGallery({ stills }: StillsGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((i) => (i === null ? null : (i + 1) % stills.length));
      if (e.key === "ArrowLeft")
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + stills.length) % stills.length
        );
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIdx, stills.length]);

  if (stills.length === 0) return null;

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-6 pt-24 md:pt-36">
      <div className="flex flex-col gap-6">
        <h2 className="type-mono-meta text-[var(--text-muted)]">STILLS</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-10">
          {stills.map((still, idx) => (
            <figure key={still.frame + idx} className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="w-full aspect-[16/9] overflow-hidden bg-[var(--surface)] cursor-zoom-in block"
              >
                <img
                  src={optimizeSanityImage(still.src, { width: 960, quality: 78 })}
                  srcSet={buildSanitySrcSet(still.src, [480, 800, 1200], 78)}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt={still.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </button>
              <figcaption className="type-mono-meta text-[var(--text-muted)]">
                {still.frame}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/94 flex items-center justify-center p-4 md:p-10 select-none"
          onClick={() => setActiveIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="type-mono-meta fixed top-[30px] left-4 md:left-6 text-[var(--text-muted)]">
            {stills[activeIdx].frame} · {String(activeIdx + 1).padStart(2, "0")}/
            {String(stills.length).padStart(2, "0")}
          </div>
          <button
            type="button"
            onClick={() => setActiveIdx(null)}
            className="type-mono-nav fixed top-[20px] right-4 md:right-6 py-2.5 pl-3 text-[var(--text-primary)] hover:text-[var(--text-muted)] cursor-pointer"
          >
            ✕ CLOSE
          </button>

          <img
            src={optimizeSanityImage(stills[activeIdx].src, {
              width: 1920,
              quality: 82,
            })}
            srcSet={buildSanitySrcSet(
              stills[activeIdx].src,
              [960, 1440, 1920],
              82
            )}
            sizes="100vw"
            alt={stills[activeIdx].alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[82vh] object-contain"
          />
        </div>
      )}
    </section>
  );
}
