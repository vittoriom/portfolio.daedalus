"use client";

import { useState } from "react";
import type { AspectRatio } from "@/data/films";
import { buildSanitySrcSet, optimizeSanityImage } from "@/sanity/image";

interface VideoInlineProps {
  title: string;
  poster: string;
  videoUrl: string;
  previewClip: string;
  aspect: AspectRatio;
}

function getVimeoEmbedUrl(url: string): string | null {
  if (!url) return null;
  const match = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (!match) return null;
  return `https://player.vimeo.com/video/${match[1]}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
}

function getAspectBoxClass(aspect: AspectRatio): string {
  switch (aspect) {
    case "2.39:1":
      return "w-full h-[74%]";
    case "4:3":
      return "w-[75%] h-full";
    case "1:1":
      return "w-[56%] h-full";
    case "9:16":
      return "w-[32%] h-full";
    case "16:9":
    default:
      return "w-full h-full";
  }
}

export function VideoInline({
  title,
  poster,
  videoUrl,
  previewClip,
  aspect,
}: VideoInlineProps) {
  const [playing, setPlaying] = useState(false);
  const vimeoEmbed = getVimeoEmbedUrl(videoUrl);
  const innerBoxClass = getAspectBoxClass(aspect);

  return (
    <div className="w-full max-w-[1280px] aspect-[16/9] bg-black flex items-center justify-center overflow-hidden relative">
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-black ${innerBoxClass}`}
      >
        {!playing ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title}`}
            className="group relative w-full h-full flex items-center justify-center cursor-pointer bg-black"
          >
            {poster && (
              <img
                src={optimizeSanityImage(poster, { width: 1280, quality: 80 })}
                srcSet={buildSanitySrcSet(poster, [640, 960, 1280, 1600], 80)}
                sizes="(min-width: 1280px) 1280px, 100vw"
                alt={title}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.015] transition-all duration-500"
              />
            )}
            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
            <span className="relative z-10 inline-flex items-center gap-2 whitespace-nowrap px-5 py-3 border border-[var(--text-primary)]/40 bg-black/60 backdrop-blur-sm type-mono-nav text-[var(--text-primary)] group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg)] transition-colors">
              <span>▶</span>
              <span>PLAY</span>
            </span>
          </button>
        ) : vimeoEmbed ? (
          <iframe
            src={vimeoEmbed}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : previewClip ? (
          <video
            src={previewClip}
            poster={optimizeSanityImage(poster, { width: 1280, quality: 80 })}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain bg-black"
          />
        ) : (
          <div className="type-mono-meta text-[var(--text-muted)]">
            VIDEO UNAVAILABLE
          </div>
        )}
      </div>
    </div>
  );
}
