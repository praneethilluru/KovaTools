"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Braces,
  Check,
  Copy,
  Key,
  RefreshCw,
  Regex,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { ulid } from "ulid";
import { v4 as uuidv4 } from "uuid";
import { useAppShell } from "@/components/shared/AppShellProvider";

type SandboxTabId = "jwt" | "json" | "uuid" | "regex";

const DEFAULT_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJrb3ZhX3Vzcl8wMTk0IiwiZW1haWwiOiJhbGV4LmRldkBleGFtcGxlLmNvbSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTczMzAxNzIwMCwiZXhwIjoxNzk2MDg5MjAwfQ.kQ8xH5J1uT9lM4zX2nR7vB8pW6sD3cE1aY0gF9qV2tU";

const DEFAULT_JSON = `{
  "service": "kovatools-edge",
  "clientOnly": true,
  "tools": 86,
  "features": ["jwt", "json", "uuid", "regex"]
}`;

const BASELINE_JSON = `{
  "service": "kovatools-edge",
  "clientOnly": true,
  "tools": 82,
  "features": ["jwt", "json", "uuid"]
}`;

const DEFAULT_REGEX_PATTERN = "\\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}\\b";
const DEFAULT_REGEX_FLAGS = "gi";
const DEFAULT_REGEX_TEXT =
  "Reach KovaTools support at hello@kovatools.dev or security@kovatools.dev — zero telemetry sent.";

function decodeBase64Url(part: string): string {
  const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    "="
  );
  const bin = atob(padded);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function generate256BitHex(): string {
  const bytes = new Uint8Array(32);
  if (typeof window !== "undefined" && window.crypto) {
    window.crypto.getRandomValues(bytes);
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function HeroSandbox() {
  const { openCommandPalette } = useAppShell();
  const [activeTab, setActiveTab] = useState<SandboxTabId>("jwt");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Tab 1: JWT Parser state
  const [jwtInput, setJwtInput] = useState(DEFAULT_JWT);

  // Tab 2: JSON Prettify & Diff state
  const [jsonInput, setJsonInput] = useState(DEFAULT_JSON);
  const [showJsonDiff, setShowJsonDiff] = useState(false);

  // Tab 3: UUID / ULID / 256-bit secret state
  const [idBundle, setIdBundle] = useState(() => ({
    uuid: uuidv4(),
    ulid: ulid(),
    secret256: generate256BitHex(),
  }));

  // Tab 4: Regex Tester state
  const [regexPattern, setRegexPattern] = useState(DEFAULT_REGEX_PATTERN);
  const [regexFlags, setRegexFlags] = useState(DEFAULT_REGEX_FLAGS);
  const [regexText, setRegexText] = useState(DEFAULT_REGEX_TEXT);

  const copyValue = async (text: string, key = "main") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard restrictions
    }
  };

  // Decoded JWT
  const decodedJwt = useMemo(() => {
    const parts = jwtInput.trim().split(".");
    if (parts.length < 2) {
      return { valid: false, header: "", payload: "", error: "Token must have header.payload.signature" };
    }
    try {
      const headerObj = JSON.parse(decodeBase64Url(parts[0]));
      const payloadObj = JSON.parse(decodeBase64Url(parts[1]));
      return {
        valid: true,
        header: JSON.stringify(headerObj, null, 2),
        payload: JSON.stringify(payloadObj, null, 2),
        error: "",
      };
    } catch {
      return { valid: false, header: "", payload: "", error: "Invalid Base64Url or JSON payload" };
    }
  }, [jwtInput]);

  // JSON stats & diff
  const jsonStats = useMemo(() => {
    const bytes = new Blob([jsonInput]).size;
    try {
      const parsed = JSON.parse(jsonInput);
      return { valid: true, bytes, parsed, error: "" };
    } catch (err) {
      return {
        valid: false,
        bytes,
        parsed: null,
        error: err instanceof Error ? err.message : "Invalid JSON",
      };
    }
  }, [jsonInput]);

  const jsonDiffRows = useMemo(() => {
    const baseLines = BASELINE_JSON.split("\n");
    const currLines = jsonInput.split("\n");
    const maxLen = Math.max(baseLines.length, currLines.length);
    const rows: Array<{ type: "same" | "added" | "removed"; line: string }> = [];
    for (let i = 0; i < maxLen; i++) {
      const a = baseLines[i];
      const b = currLines[i];
      if (a === b && a !== undefined) {
        rows.push({ type: "same", line: a });
      } else {
        if (a !== undefined) rows.push({ type: "removed", line: a });
        if (b !== undefined) rows.push({ type: "added", line: b });
      }
    }
    return rows;
  }, [jsonInput]);

  // Regex evaluation
  const regexResult = useMemo(() => {
    if (!regexPattern) {
      return { valid: true, matches: [] as string[], segments: [{ text: regexText, match: false }], error: "" };
    }
    try {
      const safeFlags = regexFlags.includes("g") ? regexFlags : `${regexFlags}g`;
      const re = new RegExp(regexPattern, safeFlags);
      const matches: string[] = [];
      const segments: Array<{ text: string; match: boolean }> = [];
      let lastIndex = 0;
      let m: RegExpExecArray | null;
      let guard = 0;
      while ((m = re.exec(regexText)) !== null && guard < 120) {
        guard++;
        if (m.index > lastIndex) {
          segments.push({ text: regexText.slice(lastIndex, m.index), match: false });
        }
        const matchedText = m[0];
        matches.push(matchedText);
        segments.push({ text: matchedText, match: true });
        lastIndex = m.index + matchedText.length;
        if (matchedText.length === 0) {
          re.lastIndex++;
        }
      }
      if (lastIndex < regexText.length) {
        segments.push({ text: regexText.slice(lastIndex), match: false });
      }
      return { valid: true, matches, segments, error: "" };
    } catch (err) {
      return {
        valid: false,
        matches: [],
        segments: [{ text: regexText, match: false }],
        error: err instanceof Error ? err.message : "Invalid regex",
      };
    }
  }, [regexPattern, regexFlags, regexText]);

  const handleFormatAction = () => {
    if (activeTab === "json") {
      try {
        setJsonInput(JSON.stringify(JSON.parse(jsonInput), null, 2));
      } catch {
        // ignore invalid json
      }
    } else if (activeTab === "uuid") {
      setIdBundle({
        uuid: uuidv4(),
        ulid: ulid(),
        secret256: generate256BitHex(),
      });
    } else if (activeTab === "jwt") {
      setJwtInput((v) => v.trim());
    } else if (activeTab === "regex") {
      setShowJsonDiff(false);
    }
  };

  const handleResetAction = () => {
    if (activeTab === "jwt") setJwtInput(DEFAULT_JWT);
    if (activeTab === "json") {
      setJsonInput(DEFAULT_JSON);
      setShowJsonDiff(false);
    }
    if (activeTab === "uuid") {
      setIdBundle({
        uuid: uuidv4(),
        ulid: ulid(),
        secret256: generate256BitHex(),
      });
    }
    if (activeTab === "regex") {
      setRegexPattern(DEFAULT_REGEX_PATTERN);
      setRegexFlags(DEFAULT_REGEX_FLAGS);
      setRegexText(DEFAULT_REGEX_TEXT);
    }
  };

  const handleCopyAction = () => {
    if (activeTab === "jwt") {
      copyValue(
        decodedJwt.valid
          ? `Header:\n${decodedJwt.header}\n\nPayload:\n${decodedJwt.payload}`
          : jwtInput,
        "toolbar"
      );
    } else if (activeTab === "json") {
      copyValue(jsonInput, "toolbar");
    } else if (activeTab === "uuid") {
      copyValue(
        `UUIDv4: ${idBundle.uuid}\nULID:   ${idBundle.ulid}\n256bit: ${idBundle.secret256}`,
        "toolbar"
      );
    } else {
      copyValue(regexResult.matches.join("\n") || regexPattern, "toolbar");
    }
  };

  const tabs: Array<{
    id: SandboxTabId;
    label: string;
    slug: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "jwt",
      label: "JWT Parser",
      slug: "jwt-parser",
      icon: <Key className="h-3.5 w-3.5" />,
    },
    {
      id: "json",
      label: "JSON Prettify & Diff",
      slug: "json-prettify",
      icon: <Braces className="h-3.5 w-3.5" />,
    },
    {
      id: "uuid",
      label: "UUID / Token",
      slug: "uuid-generator",
      icon: <Sparkles className="h-3.5 w-3.5" />,
    },
    {
      id: "regex",
      label: "Regex Tester",
      slug: "regex-tester",
      icon: <Regex className="h-3.5 w-3.5" />,
    },
  ];

  const activeTabMeta = tabs.find((t) => t.id === activeTab)!;

  return (
    <section className="relative overflow-hidden pt-14 pb-24 sm:pt-20 sm:pb-32">
      {/* Subtle minimalist geometric hills & isometric shapes framing left and right */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-16 mx-auto max-w-[1440px]"
        aria-hidden="true"
      >
        {/* Left geometric pastel columns / hill accents */}
        <motion.svg
          viewBox="0 0 280 420"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 top-[210px] hidden h-[380px] w-[220px] opacity-95 lg:block xl:left-4"
          fill="none"
        >
          <path
            d="M16 140C16 112 39 89 67 89C95 89 118 112 118 140V405H16V140Z"
            fill="#CFEAF7"
          />
          <path
            d="M94 210C94 185 114 165 139 165C164 165 184 185 184 210V405H94V210Z"
            fill="#D4ECD6"
          />
          <rect
            x="48"
            y="268"
            width="82"
            height="137"
            rx="41"
            fill="#F9E8BE"
          />
          <circle cx="204" cy="348" r="32" fill="#E2E3F1" />
          <line
            x1="0"
            y1="405"
            x2="265"
            y2="405"
            stroke="#E5E5E0"
            strokeWidth="1.5"
          />
        </motion.svg>

        {/* Right geometric pastel columns / hill accents */}
        <motion.svg
          viewBox="0 0 280 420"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 top-[195px] hidden h-[390px] w-[220px] opacity-95 lg:block xl:right-4"
          fill="none"
        >
          <path
            d="M162 125C162 97 185 74 213 74C241 74 264 97 264 125V405H162V125Z"
            fill="#D4ECD6"
          />
          <path
            d="M92 204C92 179 112 159 137 159C162 159 182 179 182 204V405H92V204Z"
            fill="#E2E3F1"
          />
          <rect
            x="132"
            y="260"
            width="84"
            height="145"
            rx="42"
            fill="#CFEAF7"
          />
          <circle cx="62" cy="342" r="34" fill="#F9E8BE" />
          <line
            x1="15"
            y1="405"
            x2="280"
            y2="405"
            stroke="#E5E5E0"
            strokeWidth="1.5"
          />
        </motion.svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1300px] px-5 sm:px-8">
        {/* Centered Headline Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[760px] text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E5E0] bg-white/90 px-3.5 py-1 text-xs font-medium text-[#666662] shadow-[0_1px_2px_rgba(20,20,19,0.03)] backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#40AA4A]" />
            <span>86 client-side tools · 100% browser local</span>
          </div>

          <h1 className="text-[42px] font-medium leading-[1.06] tracking-[-0.04em] text-[#141413] sm:text-[58px] lg:text-[64px]">
            Every developer utility, fast and local.
          </h1>

          <p className="mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.55] text-[#666662] sm:text-[18px]">
            80+ essential tools for formatting, encoding, hashing, debugging, and
            generating—running 100% client-side in your browser with zero tracking.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/tools"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#262522] px-6 text-[15px] font-medium text-white shadow-[0_6px_18px_-6px_rgba(20,20,19,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3A3833] active:scale-[0.97]"
            >
              Open KovaTools
            </Link>
            <a
              href="#explorer"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#E5E5E0] bg-white px-6 text-[15px] font-medium text-[#141413] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#141413]/25 hover:bg-[#F1F1EE] active:scale-[0.97]"
            >
              Browse all 80+ tools
            </a>
          </div>
        </motion.div>

        {/* Interactive Floating Quick-Switch Sandbox Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-14 max-w-[980px] rounded-[24px] border border-[#E5E5E0] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(20,20,19,0.12)] sm:p-5"
        >
          {/* Card Top Bar: Tabs + Shortcut Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5E0] pb-3.5">
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="KovaTools quick sandbox utilities"
            >
              {tabs.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "text-[#141413]"
                        : "text-[#666662] hover:text-[#141413]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hero-sandbox-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full border border-[#E5E5E0] bg-[#F1F1EE]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Working keyboard shortcut / action badges */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={openCommandPalette}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-2.5 font-mono text-[11px] font-medium text-[#666662] transition-colors hover:border-[#141413]/25 hover:text-[#141413]"
                title="Open command palette"
              >
                <span>⌘K</span>
              </button>
              <button
                type="button"
                onClick={handleCopyAction}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-2.5 text-xs font-medium text-[#141413] transition-colors hover:bg-[#F1F1EE]"
              >
                {copiedKey === "toolbar" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#40AA4A]" />
                    <span className="text-[#205525]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#666662]" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleFormatAction}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-2.5 text-xs font-medium text-[#141413] transition-colors hover:bg-[#F1F1EE]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#666662]" />
                <span>{activeTab === "uuid" ? "Generate" : "Format"}</span>
              </button>
              <button
                type="button"
                onClick={handleResetAction}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-2.5 text-xs font-medium text-[#666662] transition-colors hover:bg-[#F1F1EE] hover:text-[#141413]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Card Content Area */}
          <div className="mt-4 min-h-[290px]">
            <AnimatePresence mode="wait">
              {activeTab === "jwt" && (
                <motion.div
                  key="jwt"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="grid gap-4 lg:grid-cols-2"
                >
                  <div className="flex flex-col rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-medium text-[#666662]">
                        Encoded JWT Token
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          decodedJwt.valid
                            ? "bg-[#E6F3E7] text-[#205525]"
                            : "bg-[#FEE2E2] text-[#991B1B]"
                        }`}
                      >
                        {decodedJwt.valid ? "Valid structure" : "Invalid JWT"}
                      </span>
                    </div>
                    <textarea
                      value={jwtInput}
                      onChange={(e) => setJwtInput(e.target.value)}
                      rows={8}
                      spellCheck={false}
                      aria-label="Encoded JWT token"
                      className="w-full flex-1 resize-none rounded-xl border border-[#E5E5E0] bg-white p-3 font-mono text-xs leading-relaxed text-[#141413] focus:border-[#141413]/40 focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-3">
                    <div className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#666662]">
                          Header (Algorithm & Type)
                        </span>
                        <span className="rounded-full bg-[#E2F2F9] px-2 py-0.5 font-mono text-[10px] font-medium text-[#164F6B]">
                          HEADER
                        </span>
                      </div>
                      <pre className="overflow-x-auto rounded-xl border border-[#E5E5E0] bg-white p-3 font-mono text-xs leading-relaxed text-[#141413]">
                        {decodedJwt.valid ? decodedJwt.header : decodedJwt.error}
                      </pre>
                    </div>

                    <div className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#666662]">
                          Payload (Claims)
                        </span>
                        <span className="rounded-full bg-[#E6F3E7] px-2 py-0.5 font-mono text-[10px] font-medium text-[#205525]">
                          PAYLOAD
                        </span>
                      </div>
                      <pre className="max-h-[150px] overflow-auto rounded-xl border border-[#E5E5E0] bg-white p-3 font-mono text-xs leading-relaxed text-[#141413]">
                        {decodedJwt.valid ? decodedJwt.payload : "—"}
                      </pre>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "json" && (
                <motion.div
                  key="json"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          jsonStats.valid
                            ? "bg-[#E6F3E7] text-[#205525]"
                            : "bg-[#FEE2E2] text-[#991B1B]"
                        }`}
                      >
                        {jsonStats.valid ? "Valid JSON" : "Syntax error"}
                      </span>
                      <span className="rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-2.5 py-0.5 font-mono text-xs text-[#666662]">
                        {jsonStats.bytes} B
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          try {
                            setJsonInput(
                              JSON.stringify(JSON.parse(jsonInput), null, 2)
                            );
                          } catch {
                            // ignore
                          }
                        }}
                        className="rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-1 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
                      >
                        Prettify (2 spaces)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          try {
                            setJsonInput(JSON.stringify(JSON.parse(jsonInput)));
                          } catch {
                            // ignore
                          }
                        }}
                        className="rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-1 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
                      >
                        Minify
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowJsonDiff((v) => !v)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                          showJsonDiff
                            ? "border-[#262522] bg-[#262522] text-white"
                            : "border-[#E5E5E0] bg-[#F7F7F5] text-[#141413] hover:bg-[#F1F1EE]"
                        }`}
                      >
                        {showJsonDiff ? "Hide Diff" : "Compare Diff"}
                      </button>
                    </div>
                  </div>

                  <div
                    className={`grid gap-4 ${
                      showJsonDiff ? "lg:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    <textarea
                      value={jsonInput}
                      onChange={(e) => setJsonInput(e.target.value)}
                      rows={9}
                      spellCheck={false}
                      aria-label="JSON payload"
                      className="w-full resize-none rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4 font-mono text-xs leading-relaxed text-[#141413] focus:border-[#141413]/40 focus:bg-white focus:outline-none"
                    />
                    {showJsonDiff && (
                      <div className="max-h-[224px] overflow-auto rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-3 font-mono text-xs">
                        <div className="mb-2 text-[11px] font-sans font-medium text-[#666662]">
                          Diff vs. baseline schema
                        </div>
                        {jsonDiffRows.map((row, idx) => (
                          <div
                            key={idx}
                            className={`rounded px-2 py-0.5 whitespace-pre-wrap ${
                              row.type === "added"
                                ? "bg-[#E6F3E7] text-[#205525]"
                                : row.type === "removed"
                                ? "bg-[#FEE2E2] text-[#991B1B]"
                                : "text-[#666662]"
                            }`}
                          >
                            {row.type === "added"
                              ? "+ "
                              : row.type === "removed"
                              ? "- "
                              : "  "}
                            {row.line}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeTab === "uuid" && (
                <motion.div
                  key="uuid"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#666662]">
                      Generated with Web Crypto CSPRNG inside your browser tab.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setIdBundle({
                          uuid: uuidv4(),
                          ulid: ulid(),
                          secret256: generate256BitHex(),
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#262522] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#3A3833]"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Regenerate all
                    </button>
                  </div>

                  <div className="grid gap-3">
                    {[
                      {
                        key: "uuid",
                        label: "UUID v4 (Random 128-bit)",
                        badge: "RFC 4122",
                        tone: "bg-[#E2F2F9] text-[#164F6B]",
                        value: idBundle.uuid,
                      },
                      {
                        key: "ulid",
                        label: "ULID (Lexicographically Sortable)",
                        badge: "48-bit TS",
                        tone: "bg-[#E6F3E7] text-[#205525]",
                        value: idBundle.ulid,
                      },
                      {
                        key: "secret256",
                        label: "256-Bit Hex Secret Key",
                        badge: "CSPRNG",
                        tone: "bg-[#FCF1D8] text-[#A04A08]",
                        value: idBundle.secret256,
                      },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex flex-col justify-between gap-2 rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-[#666662]">
                              {item.label}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${item.tone}`}
                            >
                              {item.badge}
                            </span>
                          </div>
                          <div className="mt-1 truncate font-mono text-sm font-medium text-[#141413]">
                            {item.value}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => copyValue(item.value, item.key)}
                          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-[#E5E5E0] bg-white px-3 py-1.5 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE] sm:self-center"
                        >
                          {copiedKey === item.key ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#40AA4A]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#666662]" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === "regex" && (
                <motion.div
                  key="regex"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-3"
                >
                  <div className="grid gap-3 sm:grid-cols-[1fr_110px]">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#666662]">
                        Regular Expression
                      </label>
                      <input
                        type="text"
                        value={regexPattern}
                        onChange={(e) => setRegexPattern(e.target.value)}
                        spellCheck={false}
                        className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 font-mono text-xs text-[#141413] focus:border-[#141413]/40 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#666662]">
                        Flags
                      </label>
                      <input
                        type="text"
                        value={regexFlags}
                        onChange={(e) => setRegexFlags(e.target.value)}
                        spellCheck={false}
                        className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 font-mono text-xs text-[#141413] focus:border-[#141413]/40 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 lg:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-[#666662]">
                        Test String
                      </label>
                      <textarea
                        value={regexText}
                        onChange={(e) => setRegexText(e.target.value)}
                        rows={4}
                        spellCheck={false}
                        className="w-full resize-none rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3 font-mono text-xs leading-relaxed text-[#141413] focus:border-[#141413]/40 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#666662]">
                          Live Match Preview
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            regexResult.valid
                              ? "bg-[#E2F2F9] text-[#164F6B]"
                              : "bg-[#FEE2E2] text-[#991B1B]"
                          }`}
                        >
                          {regexResult.valid
                            ? `${regexResult.matches.length} match${
                                regexResult.matches.length === 1 ? "" : "es"
                              }`
                            : "Invalid pattern"}
                        </span>
                      </div>

                      <div className="rounded-lg border border-[#E5E5E0] bg-white p-2.5 font-mono text-xs leading-relaxed text-[#141413]">
                        {regexResult.valid
                          ? regexResult.segments.map((seg, i) =>
                              seg.match ? (
                                <mark
                                  key={i}
                                  className="rounded bg-[#E2F2F9] px-1 py-0.5 text-[#164F6B]"
                                >
                                  {seg.text}
                                </mark>
                              ) : (
                                <span key={i}>{seg.text}</span>
                              )
                            )
                          : regexResult.error}
                      </div>

                      {regexResult.matches.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {regexResult.matches.map((m, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center rounded-full border border-[#2F95C6]/25 bg-[#E2F2F9] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#164F6B]"
                            >
                              #{idx + 1}: {m}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Card Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E5E0] pt-3 text-xs text-[#666662]">
            <span>All processing stays in browser memory · Zero network calls</span>
            <Link
              href={`/tools/${activeTabMeta.slug}`}
              className="inline-flex items-center gap-1 font-medium text-[#141413] hover:underline"
            >
              Open full {activeTabMeta.label} tool
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
