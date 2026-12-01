"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Search, Star } from "lucide-react";
import {
  BADGE_STYLES,
  KOVA_TOOLS,
  WORKSPACE_CATEGORIES,
  type WorkspaceCategory,
} from "@/lib/tools-catalog";
import { WorkspaceShell } from "@/components/tools/WorkspaceShell";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { useAppShell } from "@/components/shared/AppShellProvider";

function ToolsIndexContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as WorkspaceCategory | null;
  const [selectedCat, setSelectedCat] = useState<"All" | WorkspaceCategory>(
    initialCategory && WORKSPACE_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : "All"
  );
  const [query, setQuery] = useState("");
  const { favorites, toggleFavorite } = useAppShell();

  const favoriteList = useMemo(
    () => KOVA_TOOLS.filter((t) => favorites.includes(t.slug)),
    [favorites]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KOVA_TOOLS.filter((tool) => {
      const catOk =
        selectedCat === "All" || tool.workspaceCategory === selectedCat;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${tool.name} ${tool.description} ${tool.keywords.join(" ")}`.toLowerCase();
      return q.split(/\s+/).every((part) => hay.includes(part));
    });
  }, [selectedCat, query]);

  return (
    <WorkspaceShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#666662]">
              KovaTools Workspace
            </p>
            <h1 className="mt-2 text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-[#141413]">
              All {KOVA_TOOLS.length} developer utilities
            </h1>
            <p className="mt-2 text-sm text-[#666662]">
              Every tool runs locally in your browser with zero tracking or server uploads.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#666662]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter tools..."
              className="h-10 w-full rounded-full border border-[#E5E5E0] bg-white pl-10 pr-4 text-sm text-[#141413] placeholder:text-[#666662]/70 focus:border-[#141413]/30 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {(["All", ...WORKSPACE_CATEGORIES] as const).map((cat) => {
            const active = selectedCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#262522] text-white"
                    : "border border-[#E5E5E0] bg-white text-[#666662] hover:text-[#141413]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Favorites section */}
        {favoriteList.length > 0 && selectedCat === "All" && !query && (
          <div>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#666662]">
              Your Favorite Tools ({favoriteList.length})
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteList.map((tool) => {
                const badge = BADGE_STYLES[tool.badgeTone];
                return (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E5E5E0] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#141413]/25 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${badge.bg} ${badge.border} ${badge.text}`}
                      >
                        <ToolIcon name={tool.iconName} className="h-4 w-4" />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          toggleFavorite(tool.slug);
                        }}
                        aria-label="Remove from favorites"
                        className="rounded-full p-1 hover:bg-[#F1F1EE]"
                      >
                        <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" />
                      </button>
                    </div>
                    <div className="mt-3">
                      <div className="text-[15px] font-medium text-[#141413]">
                        {tool.name}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#666662]">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Tools Grid */}
        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#666662]">
            {selectedCat === "All" ? "All Tools" : selectedCat} ({filteredTools.length})
          </h2>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => {
              const badge = BADGE_STYLES[tool.badgeTone];
              const isFav = favorites.includes(tool.slug);
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E5E0] bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-[#141413]/25 hover:shadow-[0_14px_30px_-18px_rgba(20,20,19,0.18)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border ${badge.bg} ${badge.border} ${badge.text}`}
                      >
                        <ToolIcon name={tool.iconName} className="h-4 w-4" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${badge.bg} ${badge.text} ${badge.border}`}
                        >
                          {tool.workspaceCategory}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            toggleFavorite(tool.slug);
                          }}
                          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                          className="rounded-full p-1 hover:bg-[#F1F1EE]"
                        >
                          <Star
                            className={`h-3.5 w-3.5 ${
                              isFav
                                ? "fill-[#D97706] text-[#D97706]"
                                : "text-[#666662]/50 group-hover:text-[#666662]"
                            }`}
                          />
                        </button>
                      </div>
                    </div>

                    <h3 className="mt-3.5 text-[15px] font-medium text-[#141413]">
                      {tool.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#666662]">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F1F1EE] pt-2.5 text-[11px] font-medium text-[#666662] group-hover:text-[#141413]">
                    <span className="font-mono">/{tool.slug}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </WorkspaceShell>
  );
}

export default function ToolsIndexPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F7F5]" />}>
      <ToolsIndexContent />
    </Suspense>
  );
}
