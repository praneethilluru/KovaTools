"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, Star, X } from "lucide-react";
import { BADGE_STYLES, KOVA_TOOLS } from "@/lib/tools-catalog";
import { ToolIcon } from "@/components/shared/ToolIcon";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  favorites: string[];
}

export function CommandPalette({
  open,
  onClose,
  favorites,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      const favTools = KOVA_TOOLS.filter((t) => favorites.includes(t.slug));
      const popularTools = KOVA_TOOLS.filter(
        (t) => !favorites.includes(t.slug) && t.isPopular
      );
      const rest = KOVA_TOOLS.filter(
        (t) => !favorites.includes(t.slug) && !t.isPopular
      );
      return [...favTools, ...popularTools, ...rest].slice(0, 14);
    }

    return KOVA_TOOLS.filter((tool) => {
      const haystack = `${tool.name} ${tool.description} ${tool.landingCategory} ${tool.workspaceCategory} ${tool.keywords.join(" ")}`.toLowerCase();
      return q.split(/\s+/).every((part) => haystack.includes(part));
    }).slice(0, 18);
  }, [query, favorites]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredTools.length > 0 ? (prev + 1) % filteredTools.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredTools.length > 0
            ? (prev - 1 + filteredTools.length) % filteredTools.length
            : 0
        );
      } else if (e.key === "Enter" && filteredTools[selectedIndex]) {
        e.preventDefault();
        router.push(`/tools/${filteredTools[selectedIndex].slug}`);
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, filteredTools, selectedIndex, router, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#141413]/30 px-4 pt-[12vh] backdrop-blur-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search KovaTools"
        >
          <motion.div
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_24px_70px_-15px_rgba(20,20,19,0.22)]"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-[#E5E5E0] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#666662]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 86+ client-side tools (e.g. jwt, json, sha256, subnet, cron)…"
                className="w-full bg-transparent text-sm text-[#141413] placeholder:text-[#666662]/70 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="rounded-md p-1 text-[#666662] hover:bg-[#F1F1EE] hover:text-[#141413]"
                  aria-label="Clear search"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <kbd className="hidden rounded-md border border-[#E5E5E0] bg-[#F7F7F5] px-1.5 py-0.5 font-mono text-[11px] text-[#666662] sm:inline-block">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filteredTools.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="text-sm font-medium text-[#141413]">
                    No tools matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#666662]">
                    Try searching by format or keyword like base64, bcrypt, regex, or docker.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#666662]">
                    {query
                      ? `Matching tools (${filteredTools.length})`
                      : "Recommended & Popular"}
                  </div>
                  {filteredTools.map((tool, index) => {
                    const isSelected = index === selectedIndex;
                    const badge = BADGE_STYLES[tool.badgeTone];
                    const isFav = favorites.includes(tool.slug);
                    return (
                      <button
                        key={tool.slug}
                        type="button"
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={() => {
                          router.push(`/tools/${tool.slug}`);
                          onClose();
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isSelected ? "bg-[#F1F1EE]" : "hover:bg-[#F7F7F5]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${badge.bg} ${badge.border} ${badge.text}`}
                          >
                            <ToolIcon name={tool.iconName} className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-medium text-[#141413]">
                                {tool.name}
                              </span>
                              {isFav && (
                                <Star className="h-3 w-3 fill-[#D97706] text-[#D97706]" />
                              )}
                            </div>
                            <p className="truncate text-xs text-[#666662]">
                              {tool.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            className={`hidden rounded-full border px-2 py-0.5 text-[11px] font-medium sm:inline-flex ${badge.bg} ${badge.text} ${badge.border}`}
                          >
                            {tool.landingCategory}
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform ${
                              isSelected
                                ? "translate-x-0.5 text-[#141413]"
                                : "text-[#666662]/50"
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer bar */}
            <div className="flex items-center justify-between border-t border-[#E5E5E0] bg-[#F7F7F5] px-4 py-2.5 text-[11px] text-[#666662]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-[#E5E5E0] bg-white px-1.5 py-0.5 font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="rounded border border-[#E5E5E0] bg-white px-1.5 py-0.5 font-mono text-[10px]">
                    ↵
                  </kbd>
                  open tool
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  router.push("/tools");
                  onClose();
                }}
                className="font-medium text-[#141413] hover:underline"
              >
                Browse all {KOVA_TOOLS.length} tools →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
