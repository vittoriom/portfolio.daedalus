import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full min-h-[calc(100vh-140px)] flex flex-col items-center justify-center bg-[var(--bg)] px-4 min-[810px]:px-6 py-32">
      <div className="w-full max-w-[560px] flex flex-col items-center gap-8 text-center">
        {/* Film Slate / Clapperboard Grid */}
        <div className="w-full border border-[var(--border)] bg-[var(--border)] grid grid-cols-3 gap-[1px]">
          <div className="bg-[var(--bg)] px-4 py-4 flex flex-col items-start gap-3">
            <span className="type-mono-meta text-[var(--text-muted)]">ROLL</span>
            <span className="type-card-title text-[var(--text-primary)]">
              A001
            </span>
          </div>
          <div className="bg-[var(--bg)] px-4 py-4 flex flex-col items-start gap-3">
            <span className="type-mono-meta text-[var(--text-muted)]">
              SCENE
            </span>
            <span className="type-card-title text-[var(--text-primary)]">
              404
            </span>
          </div>
          <div className="bg-[var(--bg)] px-4 py-4 flex flex-col items-start gap-3">
            <span className="type-mono-meta text-[var(--text-muted)]">TAKE</span>
            <span className="type-card-title text-[var(--text-primary)]">
              00
            </span>
          </div>
        </div>

        <h1 className="type-section">SCENE MISSING</h1>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3.5 border border-[var(--border)] hover:border-[var(--text-primary)] type-mono-nav text-[var(--text-primary)] transition-colors no-underline"
          >
            BACK TO THE REEL →
          </Link>
        </div>
      </div>
    </div>
  );
}
