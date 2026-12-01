"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  BADGE_STYLES,
  KOVA_TOOLS,
  LANDING_CATEGORIES,
  type LandingCategory,
} from "@/lib/tools-catalog";
import { ToolIcon } from "@/components/shared/ToolIcon";

export function ToolExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | LandingCategory
  >("All");
  const [showAll, setShowAll] = useState(false);

  const visibleTools = useMemo(() => {
    if (selectedCategory === "All") {
      return showAll
        ? KOVA_TOOLS
        : KOVA_TOOLS.filter((tool) => tool.featuredOnLanding);
    }
    const inCategory = KOVA_TOOLS.filter(
      (tool) => tool.landingCategory === selectedCategory
    );
    if (showAll) return inCategory;
    const featured = inCategory.filter((t) => t.featuredOnLanding);
    return featured.length > 0 ? featured : inCategory.slice(0, 6);
  }, [selectedCategory, showAll]);

  return (
    <section
      id="explorer"
      className="border-t border-[#E5E5E0] bg-[#F7F7F5]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-[560px]">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#666662]">
              Complete Suite
            </p>
            <h2 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-[#141413] sm:text-[46px]">
              Every tool, zero clutter
            </h2>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#666662]">
              Curated utilities organized cleanly by domain—jump into any
              converter, parser, or calculator without ads or modals in your way.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-10 items-center rounded-full border border-[#E5E5E0] bg-white px-4 text-[13px] font-medium text-[#141413] transition-colors hover:bg-[#F1F1EE]"
            >
              {showAll
                ? "Show featured tools"
                : `Expand all ${KOVA_TOOLS.length} tools`}
            </button>
            <Link
              href="/tools"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#3A3833]"
            >
              Workspace
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Category Filter Pills with Framer Motion layoutId */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter tools by category"
        >
          {LANDING_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === "All"
                ? KOVA_TOOLS.length
                : KOVA_TOOLS.filter((t) => t.landingCategory === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-[#E5E5E0] bg-white text-[#666662] hover:text-[#141413]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="explorer-category-pill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-[#262522]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-[#F1F1EE] text-[#666662]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tool Cards Grid */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleTools.map((tool) => {
            const badge = BADGE_STYLES[tool.badgeTone];
            return (
              <motion.div
                key={tool.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  href={`/tools/${tool.slug}`}
                  className="group flex h-full flex-col justify-between rounded-[20px] border border-[#E5E5E0] bg-white p-5 transition-shadow duration-300 hover:border-[#141413]/20 hover:shadow-[0_18px_40px_-20px_rgba(20,20,19,0.14)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${badge.bg} ${badge.border} ${badge.text}`}
                      >
                        <ToolIcon name={tool.iconName} className="h-5 w-5" />
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badge.bg} ${badge.text} ${badge.border}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${badge.dot}`}
                        />
                        {tool.landingCategory}
                      </span>
                    </div>

                    <h3 className="mt-4 text-[17px] font-medium tracking-[-0.015em] text-[#141413]">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#666662]">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F1F1EE] pt-3 text-xs font-medium text-[#666662] group-hover:text-[#141413]">
                    <span className="font-mono text-[11px] text-[#666662]/80">
                      /{tool.slug}
                    </span>
                    <span className="inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5">
                      Open tool
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
