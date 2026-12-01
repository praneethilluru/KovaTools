"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Star } from "lucide-react";
import { BADGE_STYLES, findToolBySlug } from "@/lib/tools-catalog";
import { WorkspaceShell } from "@/components/tools/WorkspaceShell";
import { ToolRenderer } from "@/components/tools/ToolRegistry";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { useAppShell } from "@/components/shared/AppShellProvider";

export function ToolDetailClient({ slug }: { slug: string }) {
  const tool = findToolBySlug(slug);
  const { favorites, toggleFavorite } = useAppShell();

  if (!tool) {
    return (
      <WorkspaceShell>
        <div className="rounded-2xl border border-[#E5E5E0] bg-white p-10 text-center">
          <h1 className="text-xl font-semibold text-[#141413]">Tool not found</h1>
          <p className="mt-2 text-sm text-[#666662]">
            No KovaTools utility exists at &ldquo;/{slug}&rdquo;.
          </p>
          <Link
            href="/tools"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-[#262522] px-5 text-xs font-medium text-white"
          >
            Back to all tools
          </Link>
        </div>
      </WorkspaceShell>
    );
  }

  const badge = BADGE_STYLES[tool.badgeTone];
  const isFav = favorites.includes(tool.slug);

  return (
    <WorkspaceShell>
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] pb-6 sm:flex-row sm:items-start">
          <div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#666662] hover:text-[#141413]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All tools
            </Link>

            <div className="mt-3 flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl border ${badge.bg} ${badge.border} ${badge.text}`}
              >
                <ToolIcon name={tool.iconName} className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[26px] font-medium leading-tight tracking-[-0.03em] text-[#141413] sm:text-[30px]">
                    {tool.name}
                  </h1>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badge.bg} ${badge.text} ${badge.border}`}
                  >
                    {tool.workspaceCategory}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-2.5 max-w-[680px] text-sm leading-relaxed text-[#666662]">
              {tool.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(tool.slug)}
            className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-xs font-medium transition-colors ${
              isFav
                ? "border-[#D97706]/30 bg-[#FCF1D8] text-[#A04A08]"
                : "border-[#E5E5E0] bg-white text-[#141413] hover:bg-[#F1F1EE]"
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                isFav ? "fill-[#D97706] text-[#D97706]" : "text-[#666662]"
              }`}
            />
            {isFav ? "Favorited" : "Add to favorites"}
          </button>
        </div>

        <ToolRenderer slug={tool.slug} />
      </div>
    </WorkspaceShell>
  );
}
