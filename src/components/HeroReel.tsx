"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteData } from "@/sanity/queries";
import { Timecode } from "./Timecode";
import { useReel } from "./ReelContext";

type TitlePhase = "in" | "visible" | "out" | "hidden";

export function HeroReel({ site }: { site: SiteData }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [phase, setPhase] = useState<TitlePhase>("in");
  const { openReel } = useReel();

  useEffect(() => {
    const tVisible = window.setTimeout(() => setPhase("visible"), 850);
    const tOut = window.setTimeout(() => setPhase("out"), 3800);
    const tHidden = window.setTimeout(() => setPhase("hidden"), 4450);

    return () => {
      window.clearTimeout(tVisible);
      window.clearTimeout(tOut);
      window.clearTimeout(tHidden);
    };
  }, [site.name]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !muted;
    videoRef.current.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section
      onClick={openReel}
      className="relative w-full max-w-[2400px] mx-auto h-[85vh] min-[810px]:h-screen overflow-hidden bg-black cursor-pointer select-none"
    >
      {/* Background Looping Reel */}
      <video
        ref={videoRef}
        src={site.heroVideo}
        poster={site.heroPoster}
        autoPlay
        loop
        muted={muted}
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Cinema Gradient Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0b0b0b]/90"
      />

      {/* Top-Right REC + Live Timecode */}
      <div className="absolute top-[84px] min-[810px]:top-24 right-4 min-[810px]:right-6 flex items-center gap-3 pointer-events-none">
        <span className="w-2 h-2 rounded-full bg-[var(--accent-red)] animate-rec" />
        <Timecode start="00:00:24:12" fps={25} />
      </div>

      {/* Bottom Hero Title & Controls */}
      <div className="absolute inset-x-0 bottom-0 px-4 min-[810px]:px-6 pb-8 min-[810px]:pb-16 flex flex-col gap-6 min-[810px]:gap-8">
        <h1
          data-text={site.name}
          className={`type-hero anaglyph-glitch ${
            phase === "in"
              ? "anaglyph-glitch--in"
              : phase === "visible"
                ? "anaglyph-glitch--visible"
                : phase === "out"
                  ? "anaglyph-glitch--out"
                  : "anaglyph-glitch--hidden"
          }`}
        >
          {site.name}
        </h1>

        <div className="flex flex-col min-[810px]:flex-row min-[810px]:items-center justify-between gap-4">
          <p className="type-mono-meta text-[var(--text-muted)]">
            {site.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 min-[810px]:gap-8">
            <button
              type="button"
              onClick={toggleSound}
              className="type-mono-nav py-3 flex items-center gap-3 text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors cursor-pointer"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  muted ? "bg-[var(--text-muted)]" : "bg-[var(--accent-green)]"
                }`}
              />
              <span>{muted ? "SOUND OFF" : "SOUND ON"}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openReel();
              }}
              className="type-mono-nav py-3 text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors cursor-pointer"
            >
              ▶ REEL
            </button>
          </div>
        </div>
      </div>

      {/* Centered Scroll Indicator */}
      <div className="hidden min-[810px]:block pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 type-mono-meta text-[var(--text-muted)]">
        SCROLL ↓
      </div>
    </section>
  );
}
