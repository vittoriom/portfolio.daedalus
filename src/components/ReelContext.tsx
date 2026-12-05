"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { SiteData } from "@/sanity/queries";

interface ReelContextValue {
  openReel: () => void;
  closeReel: () => void;
  isOpen: boolean;
}

const ReelContext = createContext<ReelContextValue>({
  openReel: () => {},
  closeReel: () => {},
  isOpen: false,
});

export function useReel() {
  return useContext(ReelContext);
}

export function ReelProvider({
  site,
  children,
}: {
  site: SiteData;
  children: ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openReel = useCallback(() => setIsOpen(true), []);
  const closeReel = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReel();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeReel]);

  return (
    <ReelContext.Provider value={{ openReel, closeReel, isOpen }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/94 select-none"
          role="dialog"
          aria-modal="true"
          aria-label={site.showreelLabel}
          onClick={closeReel}
        >
          {/* Top-left label */}
          <div className="type-mono-meta fixed top-[30px] left-4 md:left-6 text-[var(--text-muted)] pointer-events-none">
            {site.showreelLabel}
          </div>

          {/* Top-right close button */}
          <button
            type="button"
            onClick={closeReel}
            className="type-mono-nav fixed top-[20px] right-4 md:right-6 py-2.5 pl-3 text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors cursor-pointer"
          >
            ✕ CLOSE
          </button>

          {/* Centered video container (88% x 78vh) */}
          <div
            className="w-[92%] md:w-[88%] h-[56vh] md:h-[78vh] flex items-center justify-center bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={site.showreelVideo}
              poster={site.heroPoster}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          </div>
        </div>
      )}
    </ReelContext.Provider>
  );
}
