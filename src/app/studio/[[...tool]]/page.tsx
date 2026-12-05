"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-[#edeae4] flex items-center justify-center p-6">
        <div className="max-w-lg w-full border border-[#242424] p-8 flex flex-col gap-5">
          <p className="type-mono-meta text-[#8c8780]">SANITY STUDIO SETUP</p>
          <h1 className="type-section text-[40px]">Connect Sanity</h1>
          <p className="type-body text-[16px] text-[#8c8780]">
            To enable the visual CMS at <code className="text-[#edeae4]">/studio</code>,
            create a free project at{" "}
            <a
              href="https://www.sanity.io/manage"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#edeae4] underline"
            >
              sanity.io/manage
            </a>{" "}
            and set <code className="text-[#edeae4]">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
            in <code className="text-[#edeae4]">.env.local</code> (and in Vercel/Netlify environment variables).
          </p>
          <div className="bg-[#151515] border border-[#242424] p-4 font-mono text-xs text-[#edeae4] overflow-x-auto">
            NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
            <br />
            NEXT_PUBLIC_SANITY_DATASET=production
          </div>
          <p className="type-mono-meta text-[#8c8780]">
            Don&apos;t forget to add this domain to CORS Origins (with credentials) in Sanity Manage → API.
          </p>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
