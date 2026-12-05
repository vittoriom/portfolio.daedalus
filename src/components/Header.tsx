"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { SiteData } from "@/sanity/queries";
import { useReel } from "./ReelContext";

const NAV_LINKS = [
  { label: "WORK", href: "/work" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

export function Header({ site }: { site: SiteData }) {
  const pathname = usePathname();
  const { openReel } = useReel();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="h-16 px-4 md:px-6 flex items-center justify-between bg-[#0b0b0b]/80 backdrop-blur-md border-b border-white/[0.04]">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 no-underline group"
        >
          <span className="type-mono-nav text-[var(--text-primary)] group-hover:text-[var(--text-hover)] transition-colors">
            {site.name}
          </span>
          <span className="type-mono-meta text-[var(--text-muted)] hidden sm:inline">
            {site.roleBadge}
          </span>
        </Link>

        {/* Desktop & Tablet Navigation (>= 810px) */}
        <nav className="hidden min-[810px]:flex items-center gap-4 lg:gap-8">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/work" && pathname.startsWith("/work/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`type-mono-nav transition-colors no-underline ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={openReel}
            className="type-mono-nav flex items-center gap-2 py-2 pl-3 text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors cursor-pointer"
          >
            <span>▶ REEL</span>
          </button>
        </nav>

        {/* Mobile Menu Trigger (< 810px) */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="min-[810px]:hidden type-mono-nav py-2.5 pl-4 text-[var(--text-primary)] cursor-pointer"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* Mobile Full-Screen Menu Overlay */}
      {menuOpen && (
        <div className="min-[810px]:hidden fixed inset-0 top-16 z-40 bg-[var(--bg)] flex flex-col justify-between px-4 pt-10 pb-28">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/work" && pathname.startsWith("/work/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`type-section py-2 no-underline transition-colors ${
                    active
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openReel();
              }}
              className="type-section py-2 text-left text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors cursor-pointer"
            >
              ▶ REEL
            </button>
          </nav>

          <div className="flex flex-wrap items-center gap-6">
            {site.footerSocials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="type-mono-meta text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors no-underline"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
