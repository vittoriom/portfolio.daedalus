"use client";

import { useState } from "react";

interface EmailCopyProps {
  email: string;
}

export function EmailCopy({ email }: EmailCopyProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group w-full text-left border-t border-b border-[var(--border)] py-8 md:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer transition-colors hover:border-[var(--text-muted)]"
    >
      <span className="type-section text-[28px] sm:text-[40px] md:text-[56px] break-all text-[var(--text-primary)] group-hover:text-[var(--text-hover)] transition-colors">
        {email}
      </span>
      <span
        className={`type-mono-meta shrink-0 transition-colors ${
          copied
            ? "text-[var(--accent-green)]"
            : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
        }`}
      >
        {copied ? "COPIED ✓" : "CLICK TO COPY"}
      </span>
    </button>
  );
}
