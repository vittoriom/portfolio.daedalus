"use client";

import { useCallback, useRef, useState } from "react";
import { set, unset, type StringInputProps } from "sanity";

interface R2VideoInputConfig {
  folder: "hero" | "previews";
  recommendedMaxMb: number;
  recommendationText: string;
}

const SECRET_STORAGE_KEY = "portfolio_r2_upload_secret";

function formatMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function uploadWithProgress(
  uploadUrl: string,
  file: File,
  onProgress: (pct: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", uploadUrl, true);
    xhr.setRequestHeader("Content-Type", file.type || "video/mp4");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(100);
        resolve();
      } else {
        reject(
          new Error(
            `R2 upload failed (HTTP ${xhr.status}). Check bucket CORS policy.`
          )
        );
      }
    };

    xhr.onerror = () => {
      reject(
        new Error(
          "Network error uploading to Cloudflare R2. Verify bucket CORS allows PUT from this origin."
        )
      );
    };

    xhr.send(file);
  });
}

function R2VideoInputBase(
  props: StringInputProps & { config: R2VideoInputConfig }
) {
  const { value, onChange, readOnly, config } = props;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestPresignedUrl = useCallback(
    async (file: File, secret?: string | null) => {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (secret) {
        headers["x-r2-upload-secret"] = secret;
      }

      const res = await fetch("/api/r2/presign", {
        method: "POST",
        headers,
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type || "video/mp4",
          size: file.size,
          folder: config.folder,
        }),
      });

      const data = await res.json().catch(() => ({}));
      return { res, data };
    },
    [config.folder]
  );

  const handleFile = useCallback(
    async (file: File) => {
      if (readOnly) return;

      setError(null);
      setStatusNote(null);

      const maxRecommendedBytes = config.recommendedMaxMb * 1024 * 1024;
      if (file.size > maxRecommendedBytes) {
        setWarning(
          `File is ${formatMb(file.size)} (recommended: under ${config.recommendedMaxMb} MB for fast page loads). Uploading anyway…`
        );
      } else {
        setWarning(null);
      }

      setUploading(true);
      setProgress(0);

      try {
        let secret =
          typeof window !== "undefined"
            ? window.localStorage.getItem(SECRET_STORAGE_KEY)
            : null;

        let { res, data } = await requestPresignedUrl(file, secret);

        if (res.status === 401 && data?.requiresSecret) {
          const entered = window.prompt(
            "Enter the R2 upload passphrase (saved in this browser):"
          );
          if (!entered) {
            setUploading(false);
            setError("Upload cancelled (passphrase required).");
            return;
          }
          secret = entered.trim();
          window.localStorage.setItem(SECRET_STORAGE_KEY, secret);
          ({ res, data } = await requestPresignedUrl(file, secret));
        }

        if (!res.ok) {
          if (res.status === 401 && typeof window !== "undefined") {
            window.localStorage.removeItem(SECRET_STORAGE_KEY);
          }
          throw new Error(data?.error || `Presign failed (HTTP ${res.status})`);
        }

        await uploadWithProgress(data.uploadUrl, file, setProgress);
        onChange(set(data.publicUrl));
        setStatusNote(
          `Uploaded ${file.name} (${formatMb(file.size)}) to Cloudflare R2.`
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed.");
      } finally {
        setUploading(false);
      }
    },
    [config.recommendedMaxMb, onChange, readOnly, requestPresignedUrl]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void handleFile(file);
    }
    e.target.value = "";
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (readOnly || uploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFile(file);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* Preview current video if set */}
      {value && (
        <div
          style={{
            border: "1px solid rgba(128,128,128,0.28)",
            borderRadius: "6px",
            overflow: "hidden",
            background: "#0b0b0b",
          }}
        >
          <video
            key={value}
            src={value}
            controls
            muted
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              maxHeight: "240px",
              display: "block",
              objectFit: "contain",
              background: "#000",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
              padding: "8px 12px",
              fontSize: "12px",
              borderTop: "1px solid rgba(128,128,128,0.2)",
            }}
          >
            <span
              style={{
                opacity: 0.75,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              title={value}
            >
              {value}
            </span>
            {!readOnly && (
              <button
                type="button"
                onClick={() => {
                  onChange(unset());
                  setStatusNote(null);
                  setWarning(null);
                  setError(null);
                }}
                style={{
                  flexShrink: 0,
                  padding: "4px 10px",
                  borderRadius: "4px",
                  border: "1px solid rgba(239,68,68,0.5)",
                  background: "transparent",
                  color: "#f87171",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                Remove
              </button>
            )}
          </div>
        </div>
      )}

      {/* Dropzone for direct Cloudflare R2 upload */}
      {!readOnly && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploading) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          onClick={() => !uploading && fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !uploading) {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          style={{
            border: `1.5px dashed ${
              dragging ? "#60a5fa" : "rgba(128,128,128,0.4)"
            }`,
            borderRadius: "6px",
            padding: "16px",
            textAlign: "center",
            cursor: uploading ? "wait" : "pointer",
            background: dragging
              ? "rgba(96,165,250,0.08)"
              : "rgba(128,128,128,0.05)",
            transition: "border-color 150ms ease, background 150ms ease",
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/webm,video/quicktime"
            onChange={onInputChange}
            style={{ display: "none" }}
          />
          <div style={{ fontSize: "13px", fontWeight: 500 }}>
            {uploading
              ? `Uploading to Cloudflare R2… ${progress}%`
              : value
                ? "Drop or click to replace video (uploads to Cloudflare R2)"
                : "Drop or click to upload MP4 / WebM (Cloudflare R2)"}
          </div>
          <div style={{ fontSize: "12px", opacity: 0.7, marginTop: "4px" }}>
            {config.recommendationText}
          </div>

          {uploading && (
            <div
              style={{
                marginTop: "10px",
                height: "6px",
                borderRadius: "999px",
                background: "rgba(128,128,128,0.25)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  background: "#3b82f6",
                  transition: "width 120ms linear",
                }}
              />
            </div>
          )}
        </div>
      )}

      {warning && (
        <div
          style={{
            fontSize: "12px",
            padding: "8px 10px",
            borderRadius: "4px",
            border: "1px solid rgba(245,158,11,0.45)",
            background: "rgba(245,158,11,0.1)",
            color: "#fbbf24",
          }}
        >
          {warning}
        </div>
      )}

      {statusNote && (
        <div
          style={{
            fontSize: "12px",
            padding: "8px 10px",
            borderRadius: "4px",
            border: "1px solid rgba(34,197,94,0.45)",
            background: "rgba(34,197,94,0.1)",
            color: "#4ade80",
          }}
        >
          {statusNote}
        </div>
      )}

      {error && (
        <div
          style={{
            fontSize: "12px",
            padding: "8px 10px",
            borderRadius: "4px",
            border: "1px solid rgba(239,68,68,0.45)",
            background: "rgba(239,68,68,0.1)",
            color: "#f87171",
          }}
        >
          {error}
        </div>
      )}

      {/* Default Sanity URL input so external URLs can still be pasted or edited */}
      <div>
        <div style={{ fontSize: "11px", opacity: 0.65, marginBottom: "4px" }}>
          Direct Video URL (auto-filled on upload, or paste any MP4/WebM URL)
        </div>
        {props.renderDefault(props)}
      </div>
    </div>
  );
}

export function R2HeroVideoInput(props: StringInputProps) {
  return (
    <R2VideoInputBase
      {...props}
      config={{
        folder: "hero",
        recommendedMaxMb: 15,
        recommendationText:
          "Recommended: 1080p MP4 (H.264) under 15 MB · Stored on Cloudflare R2 (0 Sanity bandwidth)",
      }}
    />
  );
}

export function R2PreviewVideoInput(props: StringInputProps) {
  return (
    <R2VideoInputBase
      {...props}
      config={{
        folder: "previews",
        recommendedMaxMb: 3,
        recommendationText:
          "Recommended: 720p muted MP4 (H.264) under 3 MB · Stored on Cloudflare R2 (0 Sanity bandwidth)",
      }}
    />
  );
}
