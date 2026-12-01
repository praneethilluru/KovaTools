"use client";

import React from "react";
import Link from "next/link";
import { LogoMark } from "@/components/landing/LogoMark";
import { useAppShell } from "@/components/shared/AppShellProvider";

const MEADOW_VIDEO_URL =
  "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/4d01c727-d9c5-47c8-a778-35a451ffd39f.mp4";

export function MeadowFooter() {
  const { openCommandPalette } = useAppShell();

  return (
    <footer className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#F7F7F5]">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full translate-y-[9%] object-cover object-bottom"
      >
        <source src={MEADOW_VIDEO_URL} type="video/mp4" />
      </video>

      {/* Top-to-bottom paper haze gradient */}
      <div
        aria-hidden="true"
        className="meadow-haze-overlay pointer-events-none absolute inset-0 z-[1]"
      />

      {/* Bottom lavender fog layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[17%]"
        style={{
          background:
            "linear-gradient(to top, #e2e3f1 0%, rgb(226 227 241 / 0.6) 30%, transparent 100%)",
        }}
      />

      {/* Giant Frosted-Glass Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[3%] z-[1] flex select-none justify-center overflow-hidden px-2"
      >
        <span
          className="bg-clip-text text-center font-semibold text-transparent"
          style={{
            fontSize: "clamp(72px, 20.5vw, 330px)",
            fontWeight: 600,
            lineHeight: 0.78,
            letterSpacing: "-0.045em",
            backgroundImage:
              "linear-gradient(to bottom, rgb(255 255 255 / 0.78), rgb(214 218 246 / 0.36) 48%, rgb(255 255 255 / 0.62))",
            filter:
              "drop-shadow(0 -1px 0 rgb(255 255 255 / 0.55)) drop-shadow(0 0 18px rgb(190 200 255 / 0.45))",
          }}
        >
          KovaTools
        </span>
      </div>

      {/* Upper Content Grid */}
      <div className="relative z-[3] mx-auto w-full max-w-[1440px] px-5 pt-16 pb-36 sm:px-8 sm:pt-24 sm:pb-48 lg:px-14 lg:pb-64">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.8fr_1fr_1fr_1fr] lg:gap-10">
          {/* Column 1: Brand Block */}
          <div className="max-w-[460px]">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-[#141413]"
            >
              <LogoMark size={24} />
              <span className="text-[18px] font-semibold tracking-[-0.025em]">
                KovaTools
              </span>
            </Link>

            <h2 className="mt-5 text-[28px] font-medium leading-[1.15] tracking-[-0.03em] text-[#141413] sm:text-[34px]">
              The calm toolkit for everyday engineering
            </h2>

            <p className="mt-3.5 text-[15px] leading-[1.6] text-[#666662]">
              KovaTools gathers 80+ encoders, formatters, parsers, crypto
              generators, and network calculators into one fast, privacy-first
              workspace.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/tools"
                className="inline-flex h-11 items-center justify-center rounded-full bg-[#262522] px-6 text-[14px] font-medium text-white shadow-[0_8px_22px_-8px_rgba(20,20,19,0.4)] transition-all hover:bg-[#3A3833] active:scale-[0.97]"
              >
                Launch KovaTools
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "80+ client-side tools",
                "100% local execution",
                "Zero data sent to servers",
              ].map((chip) => (
                <span
                  key={chip}
                  className="inline-flex items-center rounded-full border border-[#E5E5E0]/90 bg-white/75 px-3 py-1 text-[12px] font-medium text-[#141413] backdrop-blur-xs"
                >
                  {chip}
                </span>
              ))}
            </div>

            <p className="mt-6 text-[13px] text-[#666662]">
              © 2026 KovaTools by Praneeth Reddy. All rights reserved.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:contents">
          {/* Column 2: Popular Tools */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#141413]">
              Popular Tools
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#666662]">
              <li>
                <Link
                  href="/tools/jwt-parser"
                  className="editorial-link hover:text-[#141413]"
                >
                  JWT Parser
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/json-prettify"
                  className="editorial-link hover:text-[#141413]"
                >
                  JSON Prettify
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/base64-string-converter"
                  className="editorial-link hover:text-[#141413]"
                >
                  Base64 Converter
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/regex-tester"
                  className="editorial-link hover:text-[#141413]"
                >
                  Regex Tester
                </Link>
              </li>
              <li>
                <Link
                  href="/tools/uuid-generator"
                  className="editorial-link hover:text-[#141413]"
                >
                  UUID Generator
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#141413]">
              Categories
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#666662]">
              <li>
                <Link
                  href="/tools?category=Crypto"
                  className="editorial-link hover:text-[#141413]"
                >
                  Crypto &amp; Security
                </Link>
              </li>
              <li>
                <Link
                  href="/tools?category=Converter"
                  className="editorial-link hover:text-[#141413]"
                >
                  Converters
                </Link>
              </li>
              <li>
                <Link
                  href="/tools?category=Web"
                  className="editorial-link hover:text-[#141413]"
                >
                  Web &amp; Auth
                </Link>
              </li>
              <li>
                <Link
                  href="/tools?category=Development"
                  className="editorial-link hover:text-[#141413]"
                >
                  DevOps &amp; Docker
                </Link>
              </li>
              <li>
                <Link
                  href="/tools?category=Network"
                  className="editorial-link hover:text-[#141413]"
                >
                  Network &amp; IPv4
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Project */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[13px] font-semibold text-[#141413]">
              Project
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3 text-[14px] text-[#666662] sm:block sm:space-y-3">
              <li>
                <Link
                  href="/tools"
                  className="editorial-link hover:text-[#141413]"
                >
                  All Tools
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="editorial-link text-left hover:text-[#141413]"
                >
                  Keyboard Shortcuts
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/praneethilluru/KovaTools"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[#141413]"
                >
                  GitHub
                </a>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="editorial-link hover:text-[#141413]"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="editorial-link hover:text-[#141413]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
