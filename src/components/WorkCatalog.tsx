"use client";

import Link from "next/link";
import { useState } from "react";
import { WORK_CATEGORIES, type Film, type FilmCategory } from "@/data/films";
import { FilmTile } from "./FilmTile";

type ViewMode = "Grid" | "List";

export function WorkCatalog({ films }: { films: Film[] }) {
  const [category, setCategory] = useState<"All" | FilmCategory>("All");
  const [view, setView] = useState<ViewMode>("Grid");

  const filtered =
    category === "All"
      ? films
      : films.filter((f) => f.category === category);

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 min-[810px]:px-6 pt-28 min-[810px]:pt-32 lg:pt-40 pb-24 min-[810px]:pb-36 flex flex-col gap-12">
      {/* Page Title */}
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-4">
          <h1 className="type-hero">Work</h1>
          <span className="type-mono-meta text-[var(--text-muted)] pt-2 min-[810px]:pt-4">
            ({String(filtered.length).padStart(2, "0")})
          </span>
        </div>
        <p className="type-mono-meta text-[var(--text-muted)]">
          FILMS, 2023 TO 2026
        </p>
      </div>

      {/* Filter Tabs + Grid/List Toggle */}
      <div className="w-full flex flex-col min-[810px]:flex-row min-[810px]:items-center justify-between gap-6 border-b border-[var(--border)] pb-4">
        <div
          className="flex flex-wrap items-center gap-x-6 min-[810px]:gap-x-8 gap-y-3"
          role="tablist"
          aria-label="Filter films by category"
        >
          {WORK_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`type-mono-nav transition-colors cursor-pointer pb-1 border-b ${
                  active
                    ? "text-[var(--text-primary)] border-[var(--text-primary)]"
                    : "text-[var(--text-muted)] border-transparent hover:text-[var(--text-primary)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-6">
          {(["Grid", "List"] as ViewMode[]).map((mode) => {
            const active = view === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setView(mode)}
                className={`type-mono-nav transition-colors cursor-pointer pb-1 border-b ${
                  active
                    ? "text-[var(--text-primary)] border-[var(--text-primary)]"
                    : "text-[var(--text-muted)] border-transparent hover:text-[var(--text-primary)]"
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center type-mono-meta text-[var(--text-muted)]">
          NO FILMS IN THIS CATEGORY YET.
        </div>
      ) : view === "Grid" ? (
        /* Grid View */
        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-x-4 gap-y-12">
          {filtered.map((film) => (
            <FilmTile key={film.slug} film={film} />
          ))}
        </div>
      ) : (
        /* List / Index View */
        <div className="w-full flex flex-col">
          {/* Table Header (Desktop/Tablet) */}
          <div className="hidden min-[810px]:grid grid-cols-[80px_1.8fr_1.2fr_1fr_1fr_40px] gap-4 pb-3 border-b border-[var(--border)] type-mono-meta text-[var(--text-muted)]">
            <span>YEAR</span>
            <span>TITLE</span>
            <span>CLIENT</span>
            <span>CATEGORY</span>
            <span>ROLE</span>
            <span className="text-right"> </span>
          </div>

          {filtered.map((film) => (
            <Link
              key={film.slug}
              href={`/work/${film.slug}`}
              className="group grid grid-cols-1 min-[810px]:grid-cols-[80px_1.8fr_1.2fr_1fr_1fr_40px] gap-2 min-[810px]:gap-4 items-baseline py-5 border-b border-[var(--border)] hover:bg-[var(--surface)]/60 transition-colors px-2 -mx-2 no-underline"
            >
              <span className="type-mono-meta text-[var(--text-muted)]">
                {film.year}
              </span>
              <span className="type-card-title text-[var(--text-primary)] group-hover:text-[var(--text-hover)] transition-colors">
                {film.title}
              </span>
              <span className="type-mono-meta text-[var(--text-muted)]">
                {film.client || "—"}
              </span>
              <span className="type-mono-meta text-[var(--text-muted)]">
                {film.category}
              </span>
              <span className="type-mono-meta text-[var(--text-muted)]">
                {film.role}
              </span>
              <span className="hidden min-[810px]:block text-right type-mono-meta text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                ▶
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
