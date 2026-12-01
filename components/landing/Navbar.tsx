"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { LogoMark } from "@/components/landing/LogoMark";
import { useAppShell } from "@/components/shared/AppShellProvider";

export function Navbar() {
  const { openCommandPalette } = useAppShell();
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        stuck
          ? "border-b border-[#E5E5E0] bg-[#F7F7F5]/80 backdrop-blur-md backdrop-saturate-150"
          : "border-b border-transparent bg-[#F7F7F5]/50 backdrop-blur-xs"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:px-14">
        {/* Left: 4-dot geometric brand mark + KovaTools wordmark */}
        <div className="flex shrink-0 items-center gap-6">
          <Link
            href="/"
            className="group flex items-center gap-2 text-[#141413] focus:outline-none sm:gap-2.5"
          >
            <LogoMark
              size={22}
              className="transition-transform duration-300 group-hover:scale-105 sm:h-6 sm:w-6"
            />
            <span className="text-[15px] font-semibold tracking-[-0.025em] sm:text-[17px]">
              KovaTools
            </span>
          </Link>

          <nav
            className="hidden items-center gap-5 text-[13px] font-medium text-[#666662] lg:flex"
            aria-label="Primary sections"
          >
            <Link
              href="/#explorer"
              className="editorial-link transition-colors hover:text-[#141413]"
            >
              Tools
            </Link>
            <Link
              href="/#workflows"
              className="editorial-link transition-colors hover:text-[#141413]"
            >
              Workflows
            </Link>
            <Link
              href="/privacy"
              className="editorial-link transition-colors hover:text-[#141413]"
            >
              Privacy
            </Link>
          </nav>
        </div>

        {/* Center: Command palette trigger */}
        <button
          type="button"
          onClick={openCommandPalette}
          className="group flex h-9 min-w-0 flex-1 max-w-[148px] items-center justify-between gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-3 text-[12px] text-[#666662] shadow-[0_1px_2px_rgba(20,20,19,0.03)] transition-all hover:border-[#141413]/25 hover:text-[#141413] sm:max-w-[290px] sm:gap-2 sm:px-3.5 sm:text-[13px]"
          aria-label="Search tools with Command K"
        >
          <span className="flex min-w-0 items-center gap-1.5 truncate sm:gap-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-[#666662] transition-colors group-hover:text-[#141413]" />
            <span className="truncate">Search tools…</span>
          </span>
          <kbd className="hidden shrink-0 rounded-md border border-[#E5E5E0] bg-[#F7F7F5] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#666662] sm:inline-block">
            ⌘K
          </kbd>
        </button>

        {/* Right: Crisp dark pill CTA button */}
        <div className="flex shrink-0 items-center">
          <Link
            href="/tools"
            className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full bg-[#262522] px-3.5 text-[12.5px] font-medium text-white transition-all duration-200 hover:bg-[#3A3833] active:scale-[0.97] sm:px-4 sm:text-[13px]"
          >
            Launch App
          </Link>
        </div>
      </div>
    </header>
  );
}
