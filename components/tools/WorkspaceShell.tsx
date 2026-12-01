"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Home,
  Menu,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  BADGE_STYLES,
  KOVA_TOOLS,
  WORKSPACE_CATEGORIES,
} from "@/lib/tools-catalog";
import { LogoMark } from "@/components/landing/LogoMark";
import { ToolIcon } from "@/components/shared/ToolIcon";
import { useAppShell } from "@/components/shared/AppShellProvider";

export function WorkspaceShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { openCommandPalette, favorites, toggleFavorite } = useAppShell();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarFilter, setSidebarFilter] = useState("");
  const [collapsedCats, setCollapsedCats] = useState<Record<string, boolean>>({});

  const favoriteTools = useMemo(
    () => KOVA_TOOLS.filter((t) => favorites.includes(t.slug)),
    [favorites]
  );

  const toggleCategory = (cat: string) => {
    setCollapsedCats((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const q = sidebarFilter.trim().toLowerCase();

  return (
    <div className="flex min-h-screen bg-[#F7F7F5] text-[#141413]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#141413]/30 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[276px] shrink-0 flex-col border-r border-[#E5E5E0] bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E5E5E0] px-5">
          <Link href="/" className="flex items-center gap-2.5">
            <LogoMark size={22} />
            <span className="text-[16px] font-semibold tracking-[-0.02em]">
              KovaTools
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#666662] hover:bg-[#F1F1EE] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Sidebar Filter */}
        <div className="border-b border-[#F1F1EE] p-3">
          <input
            type="text"
            value={sidebarFilter}
            onChange={(e) => setSidebarFilter(e.target.value)}
            placeholder="Filter sidebar tools..."
            className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 text-xs text-[#141413] placeholder:text-[#666662]/70 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Scrollable Menu */}
        <nav className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
          <Link
            href="/tools"
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
              pathname === "/tools"
                ? "bg-[#262522] text-white"
                : "text-[#666662] hover:bg-[#F1F1EE] hover:text-[#141413]"
            }`}
          >
            <Home className="h-4 w-4" />
            All {KOVA_TOOLS.length} Tools
          </Link>

          {favoriteTools.length > 0 && (
            <div>
              <div className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#666662]">
                Favorites ({favoriteTools.length})
              </div>
              <div className="mt-1 space-y-0.5">
                {favoriteTools.map((tool) => {
                  const active = pathname === `/tools/${tool.slug}`;
                  return (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-1.5 text-[13px] transition-colors ${
                        active
                          ? "bg-[#F1F1EE] font-medium text-[#141413]"
                          : "text-[#666662] hover:bg-[#F7F7F5] hover:text-[#141413]"
                      }`}
                    >
                      <ToolIcon name={tool.iconName} className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{tool.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {WORKSPACE_CATEGORIES.map((category) => {
            const tools = KOVA_TOOLS.filter(
              (t) =>
                t.workspaceCategory === category &&
                (!q ||
                  t.name.toLowerCase().includes(q) ||
                  t.keywords.some((k) => k.toLowerCase().includes(q)))
            );
            if (tools.length === 0) return null;
            const isCollapsed = collapsedCats[category] && !q;

            return (
              <div key={category}>
                <button
                  type="button"
                  onClick={() => toggleCategory(category)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#666662] hover:text-[#141413]"
                >
                  <span>
                    {category} ({tools.length})
                  </span>
                  {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                {!isCollapsed && (
                  <div className="mt-1 space-y-0.5">
                    {tools.map((tool) => {
                      const active = pathname === `/tools/${tool.slug}`;
                      const badge = BADGE_STYLES[tool.badgeTone];
                      const isFav = favorites.includes(tool.slug);
                      return (
                        <div
                          key={tool.slug}
                          className={`group flex items-center justify-between rounded-xl px-2.5 py-1.5 text-[13px] transition-colors ${
                            active
                              ? "bg-[#F1F1EE] font-medium text-[#141413]"
                              : "text-[#666662] hover:bg-[#F7F7F5] hover:text-[#141413]"
                          }`}
                        >
                          <Link
                            href={`/tools/${tool.slug}`}
                            onClick={() => setSidebarOpen(false)}
                            className="flex min-w-0 flex-1 items-center gap-2.5"
                          >
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${badge.bg} ${badge.text}`}
                            >
                              <ToolIcon name={tool.iconName} className="h-3 w-3" />
                            </span>
                            <span className="truncate">{tool.name}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(tool.slug)}
                            aria-label="Toggle favorite"
                            className={`ml-1 rounded p-0.5 transition-opacity ${
                              isFav
                                ? "opacity-100"
                                : "opacity-0 group-hover:opacity-100"
                            }`}
                          >
                            <Star
                              className={`h-3 w-3 ${
                                isFav
                                  ? "fill-[#D97706] text-[#D97706]"
                                  : "text-[#666662]"
                              }`}
                            />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#E5E5E0] px-4 py-3 text-[11px] text-[#666662]">
          <div>KovaTools v1.0 · Praneeth Reddy</div>
          <div className="mt-0.5">100% client-side execution</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#E5E5E0] bg-[#F7F7F5]/85 px-4 backdrop-blur-md sm:px-8">
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E5E0] bg-white text-[#141413] lg:hidden"
              aria-label="Open tool navigation"
            >
              <Menu className="h-4 w-4" />
            </button>
            <Link
              href="/"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5E5E0] bg-white px-3.5 text-xs font-medium text-[#141413] transition-colors hover:bg-[#F1F1EE]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#666662]" />
              <span>Back</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={openCommandPalette}
            className="flex h-9 w-full max-w-md items-center justify-between gap-2 rounded-full border border-[#E5E5E0] bg-white px-4 text-xs text-[#666662] transition-colors hover:border-[#141413]/25 hover:text-[#141413]"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5" />
              <span>Search all {KOVA_TOOLS.length} tools…</span>
            </span>
            <kbd className="rounded border border-[#E5E5E0] bg-[#F7F7F5] px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          <Link
            href="/about"
            className="hidden h-9 items-center rounded-full border border-[#E5E5E0] bg-white px-4 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE] sm:inline-flex"
          >
            About
          </Link>
        </header>

        <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 py-8 sm:px-8 sm:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
