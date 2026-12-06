"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteData } from "@/sanity/queries";
import { Timecode } from "./Timecode";
import { useReel } from "./ReelContext";

type TitlePhase = "in" | "visible" | "out" | "hidden";

const GLITCH_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";

function corruptSomeLetters(text: string, count: number): string {
  const chars = text.split("");
  const letterIndices = chars
    .map((c, i) => (c !== " " ? i : -1))
    .filter((i) => i !== -1);

  for (let n = 0; n < count && letterIndices.length > 0; n++) {
    const pick = Math.floor(Math.random() * letterIndices.length);
    const idx = letterIndices.splice(pick, 1)[0];
    chars[idx] =
      GLITCH_GLYPHS[Math.floor(Math.random() * GLITCH_GLYPHS.length)];
  }
  return chars.join("");
}

export function HeroReel({ site }: { site: SiteData }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(true);
  const [phase, setPhase] = useState<TitlePhase>("in");
  const [displayText, setDisplayText] = useState(() => site.name.toUpperCase());
  const { openReel, isOpen: isReelOpen } = useReel();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inView && !isReelOpen) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inView, isReelOpen]);

  useEffect(() => {
    const target = site.name.toUpperCase();
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setDisplayText(target);
      setPhase("visible");
      const tHide = window.setTimeout(() => setPhase("hidden"), 3500);
      return () => window.clearTimeout(tHide);
    }

    let inTimer: number | undefined;
    let outTimer: number | undefined;

    // Entrance glyph glitches (0 -> 850ms)
    let inTicks = 0;
    inTimer = window.setInterval(() => {
      inTicks += 1;
      const corruptCount = inTicks < 6 ? 4 : inTicks < 11 ? 2 : 1;
      setDisplayText(corruptSomeLetters(target, corruptCount));
    }, 60);

    const tVisible = window.setTimeout(() => {
      if (inTimer !== undefined) window.clearInterval(inTimer);
      setDisplayText(target);
      setPhase("visible");
    }, 850);

    // Subtle mid-hold glitch burst synced with idle red/cyan pulse (~2.7s)
    const tPulseStart = window.setTimeout(() => {
      setDisplayText(corruptSomeLetters(target, 2));
    }, 2760);
    const tPulseMid = window.setTimeout(() => {
      setDisplayText(corruptSomeLetters(target, 2));
    }, 2840);
    const tPulseEnd = window.setTimeout(() => {
      setDisplayText(target);
    }, 2940);

    // Exit glyph glitches (3800 -> 4450ms)
    const tOut = window.setTimeout(() => {
      setPhase("out");
      outTimer = window.setInterval(() => {
        setDisplayText(corruptSomeLetters(target, 4));
      }, 65);
    }, 3800);

    const tHidden = window.setTimeout(() => {
      if (outTimer !== undefined) window.clearInterval(outTimer);
      setDisplayText(target);
      setPhase("hidden");
    }, 4450);

    return () => {
      if (inTimer !== undefined) window.clearInterval(inTimer);
      if (outTimer !== undefined) window.clearInterval(outTimer);
      window.clearTimeout(tVisible);
      window.clearTimeout(tPulseStart);
      window.clearTimeout(tPulseMid);
      window.clearTimeout(tPulseEnd);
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
      ref={sectionRef}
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
        <Timecode randomStartRange={[0, 20 * 60]} fps={25} />
      </div>

      {/* Bottom Hero Title & Controls */}
      <div className="absolute inset-x-0 bottom-0 px-4 min-[810px]:px-6 pb-8 min-[810px]:pb-16 flex flex-col gap-6 min-[810px]:gap-8">
        <h1
          aria-label={site.name}
          data-text={displayText}
          className={`type-hero type-hero-reel whitespace-nowrap anaglyph-glitch ${
            phase === "in"
              ? "anaglyph-glitch--in"
              : phase === "visible"
                ? "anaglyph-glitch--visible"
                : phase === "out"
                  ? "anaglyph-glitch--out"
                  : "anaglyph-glitch--hidden"
          }`}
        >
          {displayText}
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
