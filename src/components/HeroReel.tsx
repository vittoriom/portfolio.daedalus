"use client";

import { useEffect, useRef, useState } from "react";
import type { SiteData } from "@/sanity/queries";
import { Timecode } from "./Timecode";
import { useReel } from "./ReelContext";

type TitlePhase = "in" | "visible" | "out" | "hidden";

interface CharCell {
  char: string;
  visible: boolean;
}

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*";

function shuffledRanks(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomGlyph(): string {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

export function HeroReel({ site }: { site: SiteData }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [phase, setPhase] = useState<TitlePhase>("in");
  const [cells, setCells] = useState<CharCell[]>(() =>
    site.name
      .toUpperCase()
      .split("")
      .map((char) => ({ char, visible: char === " " }))
  );
  const { openReel } = useReel();

  useEffect(() => {
    const target = site.name.toUpperCase();
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setCells(target.split("").map((char) => ({ char, visible: true })));
      setPhase("visible");
      const tHide = window.setTimeout(() => setPhase("hidden"), 3500);
      return () => window.clearTimeout(tHide);
    }

    const inOrder = shuffledRanks(target.length);
    const outOrder = shuffledRanks(target.length);

    let intervalId: number | undefined;
    let tOut: number | undefined;
    let tHidden: number | undefined;

    // 1. Random-order scramble IN (~900ms)
    const inFrames = 26;
    let inFrame = 0;
    setPhase("in");

    intervalId = window.setInterval(() => {
      inFrame += 1;
      const progress = inFrame / inFrames;

      setCells(
        target.split("").map((ch, idx) => {
          if (ch === " ") return { char: " ", visible: true };
          const rank = inOrder[idx] / target.length;
          // Appear slightly before locking into the real letter
          const appearAt = rank * 0.45;
          const lockAt = 0.25 + rank * 0.72;
          if (progress < appearAt) {
            return { char: ch, visible: false };
          }
          if (progress >= lockAt || inFrame >= inFrames) {
            return { char: ch, visible: true };
          }
          return { char: randomGlyph(), visible: true };
        })
      );

      if (inFrame >= inFrames) {
        window.clearInterval(intervalId);
        setPhase("visible");

        // 2. Hold clean title (~2.8s), then random-order scramble OUT (~700ms)
        tOut = window.setTimeout(() => {
          setPhase("out");
          const outFrames = 20;
          let outFrame = 0;

          intervalId = window.setInterval(() => {
            outFrame += 1;
            const outProgress = outFrame / outFrames;

            setCells(
              target.split("").map((ch, idx) => {
                if (ch === " ") return { char: " ", visible: true };
                const rank = outOrder[idx] / target.length;
                const scrambleAt = rank * 0.6;
                const vanishAt = scrambleAt + 0.32;
                if (outProgress >= vanishAt || outFrame >= outFrames) {
                  return { char: ch, visible: false };
                }
                if (outProgress >= scrambleAt) {
                  return { char: randomGlyph(), visible: true };
                }
                return { char: ch, visible: true };
              })
            );

            if (outFrame >= outFrames) {
              window.clearInterval(intervalId);
              setPhase("hidden");
            }
          }, 34);
        }, 2800);
      }
    }, 34);

    return () => {
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (tOut !== undefined) window.clearTimeout(tOut);
      if (tHidden !== undefined) window.clearTimeout(tHidden);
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
          aria-label={site.name}
          className={`type-hero text-[var(--text-primary)] transition-opacity duration-300 ${
            phase === "hidden" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {cells.map((cell, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className={cell.visible ? "opacity-100" : "opacity-0"}
            >
              {cell.char}
            </span>
          ))}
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
