"use client";

import { useEffect, useState } from "react";

interface TimecodeProps {
  start?: string;
  randomStartRange?: [number, number];
  fps?: number;
  running?: boolean;
  className?: string;
}

function parseTimecode(tc: string, fps: number): number {
  const parts = String(tc || "")
    .split(":")
    .map((p) => parseInt(p, 10) || 0);
  while (parts.length < 4) parts.unshift(0);
  return ((parts[0] * 60 + parts[1]) * 60 + parts[2]) * fps + parts[3];
}

function formatTimecode(totalFrames: number, fps: number): string {
  const frames = totalFrames % fps;
  let seconds = Math.floor(totalFrames / fps);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  seconds = seconds % 60;
  return [hours, minutes, seconds, frames]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function Timecode({
  start = "00:00:24:12",
  randomStartRange,
  fps = 25,
  running = true,
  className = "",
}: TimecodeProps) {
  const safeFps = Math.max(1, Math.round(fps || 25));
  const randomMin = randomStartRange?.[0];
  const randomMax = randomStartRange?.[1];
  const [frames, setFrames] = useState(() =>
    randomMin !== undefined && randomMax !== undefined
      ? Math.max(0, Math.round(Math.min(randomMin, randomMax) * safeFps))
      : parseTimecode(start, safeFps)
  );

  useEffect(() => {
    let base: number;
    if (randomMin !== undefined && randomMax !== undefined) {
      const minFrames = Math.max(
        0,
        Math.round(Math.min(randomMin, randomMax) * safeFps)
      );
      const maxFrames = Math.max(
        minFrames,
        Math.round(Math.max(randomMin, randomMax) * safeFps)
      );
      base = minFrames + Math.floor(Math.random() * (maxFrames - minFrames + 1));
    } else {
      base = parseTimecode(start, safeFps);
    }
    setFrames(base);

    if (
      !running ||
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const startTime = performance.now();
    const id = window.setInterval(() => {
      const elapsedFrames = Math.floor(
        ((performance.now() - startTime) / 1000) * safeFps
      );
      setFrames(base + elapsedFrames);
    }, 1000 / safeFps);

    return () => window.clearInterval(id);
  }, [start, randomMin, randomMax, safeFps, running]);

  return (
    <span
      className={`font-mono text-[12px] tracking-[0.06em] leading-none tabular-nums whitespace-nowrap text-[var(--text-muted)] ${className}`}
      style={{ fontFamily: 'var(--font-dm-mono), "DM Mono", ui-monospace, monospace' }}
    >
      {formatTimecode(frames, safeFps)}
    </span>
  );
}
