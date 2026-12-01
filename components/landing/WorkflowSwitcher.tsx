"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import CryptoJS from "crypto-js";
import YAML from "yaml";
import { colord } from "colord";

type WorkflowId = "backend" | "frontend" | "devops" | "security" | "data";

interface WorkflowSpec {
  id: WorkflowId;
  label: string;
  eyebrow: string;
  headline: string;
  highlights: Array<{ title: string; detail: string }>;
  toolSlug: string;
  toolLabel: string;
  surfaceTint: string;
}

const WORKFLOWS: WorkflowSpec[] = [
  {
    id: "backend",
    label: "Backend & APIs",
    eyebrow: "API & Auth Debugging",
    headline: "Inspect headers, bearer tokens, and status semantics in seconds.",
    highlights: [
      {
        title: "Decode JWT claims locally",
        detail: "Verify headers, expiry timestamps, and payload claims without pasting secrets online.",
      },
      {
        title: "Craft Basic Auth headers",
        detail: "Encode service-to-service credentials cleanly into RFC 7617 Authorization strings.",
      },
      {
        title: "Format complex SQL queries",
        detail: "Prettify PostgreSQL, MySQL, and BigQuery statements with instant dialect switching.",
      },
      {
        title: "Lookup HTTP status codes",
        detail: "Instant searchable guide from 100 Continue through 511 Network Authentication Required.",
      },
    ],
    toolSlug: "basic-auth-generator",
    toolLabel: "Basic Auth Header Builder",
    surfaceTint: "bg-[#E2F2F9]/55",
  },
  {
    id: "frontend",
    label: "Frontend & Web",
    eyebrow: "UI, Color & Markup",
    headline: "Convert tokens, check Open Graph tags, and preview clean HTML.",
    highlights: [
      {
        title: "HEX, RGB & HSL color conversion",
        detail: "Translate design system tokens accurately with live swatch previews.",
      },
      {
        title: "Open Graph & Twitter Card tags",
        detail: "Generate social sharing metadata ready to paste straight into Next.js or HTML heads.",
      },
      {
        title: "Markdown to sanitized HTML",
        detail: "Compile technical docs and preview rendered markup before shipping.",
      },
      {
        title: "Keyboard event & keycode tester",
        detail: "Inspect event.key, event.code, and modifier flags in real time.",
      },
    ],
    toolSlug: "color-converter",
    toolLabel: "Live Color Token Converter",
    surfaceTint: "bg-[#E6F3E7]/65",
  },
  {
    id: "devops",
    label: "DevOps & Infra",
    eyebrow: "Containers, Cron & Subnets",
    headline: "Translate CLI flags to Compose YAML, check CIDR masks, and verify chmod.",
    highlights: [
      {
        title: "Docker Run → Compose YAML",
        detail: "Convert long `docker run` commands into structured multi-line Compose manifests.",
      },
      {
        title: "Interactive Chmod matrix",
        detail: "Toggle owner, group, and public bits to get octal 755 and symbolic rwxr-xr-x.",
      },
      {
        title: "Crontab human translator",
        detail: "Validate 5-field and 6-field cron expressions with plain-English schedule summaries.",
      },
      {
        title: "IPv4 CIDR & subnet math",
        detail: "Compute broadcast addresses, usable host counts, and wildcard masks instantly.",
      },
    ],
    toolSlug: "chmod-calculator",
    toolLabel: "Chmod Permission Matrix",
    surfaceTint: "bg-[#FCF1D8]/65",
  },
  {
    id: "security",
    label: "Security & Crypto",
    eyebrow: "Zero-Leak Cryptography",
    headline: "Hash, salt, encrypt, and generate keys with zero network roundtrips.",
    highlights: [
      {
        title: "SHA-256, SHA-512 & MD5 digests",
        detail: "Compute cryptographic digests in hex or Base64 cleanly in browser memory.",
      },
      {
        title: "Bcrypt salt & verify",
        detail: "Test password hashes with configurable cost factors without leaking credentials.",
      },
      {
        title: "RSA PEM key pair generator",
        detail: "Generate 2048-bit or 4096-bit public and private PEM keys via Web/Forge crypto.",
      },
      {
        title: "TOTP 2FA code verifier",
        detail: "Validate time-based OTP secrets and provisioning URIs offline.",
      },
    ],
    toolSlug: "hash-text",
    toolLabel: "Live SHA-256 / Hash Digest",
    surfaceTint: "bg-[#E2E3F1]/65",
  },
  {
    id: "data",
    label: "Data & Formats",
    eyebrow: "Structured Data Pipelines",
    headline: "Switch cleanly between JSON, YAML, TOML, XML, and CSV schemas.",
    highlights: [
      {
        title: "JSON ↔ YAML & TOML",
        detail: "Bidirectional format conversion with strict syntax validation and indentation.",
      },
      {
        title: "JSON to CSV tables",
        detail: "Flatten object arrays into CSV with auto-detected column headers.",
      },
      {
        title: "Deep JSON & text diff",
        detail: "Spot structural changes and line-by-line additions across payload revisions.",
      },
      {
        title: "Epoch & ISO-8601 dates",
        detail: "Normalize timestamps across Unix seconds, milliseconds, UTC, and local zones.",
      },
    ],
    toolSlug: "json-to-yaml-converter",
    toolLabel: "JSON → YAML Converter",
    surfaceTint: "bg-[#E6F3E7]/55",
  },
];

export function WorkflowSwitcher() {
  const [activeId, setActiveId] = useState<WorkflowId>("backend");
  const [copied, setCopied] = useState(false);

  // Interactive states for each workflow's mini-tool card
  const [authUser, setAuthUser] = useState("kova_service");
  const [authPass, setAuthPass] = useState("s3cr3t-token-98");

  const [hexColor, setHexColor] = useState("#6CBEE4");

  const [chmodBits, setChmodBits] = useState({
    owner: { r: true, w: true, x: true },
    group: { r: true, w: false, x: true },
    public: { r: true, w: false, x: true },
  });

  const [hashInput, setHashInput] = useState("kovatools-zero-telemetry");

  const [jsonSnippet, setJsonSnippet] = useState(
    '{"name":"kovatools","mode":"client-only","ports":[3000,8443]}'
  );

  const activeWorkflow = WORKFLOWS.find((w) => w.id === activeId)!;

  const basicAuthHeader = useMemo(() => {
    try {
      const encoded = btoa(`${authUser}:${authPass}`);
      return `Authorization: Basic ${encoded}`;
    } catch {
      return "Authorization: Basic ...";
    }
  }, [authUser, authPass]);

  const colorInfo = useMemo(() => {
    const c = colord(hexColor);
    if (!c.isValid()) {
      return { valid: false, hex: hexColor, rgb: "Invalid", hsl: "Invalid" };
    }
    return {
      valid: true,
      hex: c.toHex().toUpperCase(),
      rgb: c.toRgbString(),
      hsl: c.toHslString(),
    };
  }, [hexColor]);

  const chmodResult = useMemo(() => {
    const calcDigit = (p: { r: boolean; w: boolean; x: boolean }) =>
      (p.r ? 4 : 0) + (p.w ? 2 : 0) + (p.x ? 1 : 0);
    const calcSym = (p: { r: boolean; w: boolean; x: boolean }) =>
      `${p.r ? "r" : "-"}${p.w ? "w" : "-"}${p.x ? "x" : "-"}`;

    const octal = `${calcDigit(chmodBits.owner)}${calcDigit(chmodBits.group)}${calcDigit(chmodBits.public)}`;
    const sym = `${calcSym(chmodBits.owner)}${calcSym(chmodBits.group)}${calcSym(chmodBits.public)}`;
    return { octal, sym, cmd: `chmod ${octal} deploy.sh` };
  }, [chmodBits]);

  const hashResult = useMemo(() => {
    return {
      sha256: CryptoJS.SHA256(hashInput).toString(),
      md5: CryptoJS.MD5(hashInput).toString(),
    };
  }, [hashInput]);

  const yamlOutput = useMemo(() => {
    try {
      const parsed = JSON.parse(jsonSnippet);
      return YAML.stringify(parsed);
    } catch {
      return "# Enter valid JSON to convert";
    }
  }, [jsonSnippet]);

  const handleCopyMini = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="workflows"
      className="border-t border-[#E5E5E0] bg-[#F1F1EE]/60 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[680px] text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#666662]">
            Workflows
          </p>
          <h2 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-[#141413] sm:text-[46px]">
            Built for how you actually ship
          </h2>
          <p className="mt-3 text-[16px] leading-[1.55] text-[#666662]">
            Switch roles without switching tabs—every KovaTools utility is tuned
            for rapid daily engineering tasks.
          </p>
        </motion.div>

        {/* Horizontal Pill Tabs with Framer Motion layoutId */}
        <div className="mt-10 flex justify-center">
          <div
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white p-1.5 shadow-[0_2px_10px_rgba(20,20,19,0.04)]"
            role="tablist"
            aria-label="Developer workflows"
          >
            {WORKFLOWS.map((wf) => {
              const isActive = wf.id === activeId;
              return (
                <button
                  key={wf.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(wf.id)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#666662] hover:text-[#141413]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workflow-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#262522]"
                    />
                  )}
                  <span className="relative z-10">{wf.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Content Panel */}
        <div className="mt-10 rounded-[24px] border border-[#E5E5E0] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(20,20,19,0.1)] sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkflow.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]"
            >
              {/* Left: 4 Workflow Highlights */}
              <div>
                <span className="inline-flex items-center rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-1 text-[11px] font-medium text-[#666662]">
                  {activeWorkflow.eyebrow}
                </span>
                <h3 className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-[#141413] sm:text-[32px]">
                  {activeWorkflow.headline}
                </h3>

                <ul className="mt-7 space-y-4">
                  {activeWorkflow.highlights.map((item, idx) => (
                    <motion.li
                      key={item.title}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.04 }}
                      className="flex items-start gap-3.5"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#262522]" />
                      <div>
                        <div className="text-[15px] font-medium text-[#141413]">
                          {item.title}
                        </div>
                        <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#666662]">
                          {item.detail}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Right: Matching Interactive KovaTools Mini-Tool Card */}
              <div
                className={`bg-diagonal-hairline relative rounded-[20px] border border-[#E5E5E0] p-5 sm:p-6 ${activeWorkflow.surfaceTint}`}
              >
                <div className="rounded-2xl border border-[#E5E5E0] bg-white p-5 shadow-[0_12px_30px_-14px_rgba(20,20,19,0.12)]">
                  <div className="mb-4 flex items-center justify-between border-b border-[#F1F1EE] pb-3">
                    <span className="text-xs font-semibold tracking-tight text-[#141413]">
                      {activeWorkflow.toolLabel}
                    </span>
                    <Link
                      href={`/tools/${activeWorkflow.toolSlug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#666662] hover:text-[#141413]"
                    >
                      Full view
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  {activeId === "backend" && (
                    <div className="space-y-3">
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-medium text-[#666662]">
                            Username
                          </label>
                          <input
                            type="text"
                            value={authUser}
                            onChange={(e) => setAuthUser(e.target.value)}
                            className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 font-mono text-xs text-[#141413] focus:bg-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-[11px] font-medium text-[#666662]">
                            Password / Token
                          </label>
                          <input
                            type="text"
                            value={authPass}
                            onChange={(e) => setAuthPass(e.target.value)}
                            className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 font-mono text-xs text-[#141413] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-[11px] font-medium text-[#666662]">
                            Generated Header
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyMini(basicAuthHeader)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#141413]"
                          >
                            {copied ? (
                              <Check className="h-3 w-3 text-[#40AA4A]" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copied ? "Copied" : "Copy"}
                          </button>
                        </div>
                        <code className="block break-all font-mono text-xs text-[#141413]">
                          {basicAuthHeader}
                        </code>
                      </div>
                    </div>
                  )}

                  {activeId === "frontend" && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={colorInfo.valid ? colorInfo.hex : "#6CBEE4"}
                          onChange={(e) => setHexColor(e.target.value)}
                          aria-label="Pick color"
                          className="h-11 w-14 cursor-pointer rounded-xl border border-[#E5E5E0] bg-white p-1"
                        />
                        <input
                          type="text"
                          value={hexColor}
                          onChange={(e) => setHexColor(e.target.value)}
                          className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 font-mono text-xs text-[#141413] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="space-y-2 rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3 font-mono text-xs">
                        <div className="flex justify-between">
                          <span className="text-[#666662]">HEX</span>
                          <span className="text-[#141413]">{colorInfo.hex}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#666662]">RGB</span>
                          <span className="text-[#141413]">{colorInfo.rgb}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#666662]">HSL</span>
                          <span className="text-[#141413]">{colorInfo.hsl}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeId === "devops" && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-3 gap-2 text-center">
                        {(["owner", "group", "public"] as const).map((scope) => (
                          <div
                            key={scope}
                            className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-2.5"
                          >
                            <div className="mb-2 text-[11px] font-medium capitalize text-[#666662]">
                              {scope}
                            </div>
                            <div className="flex justify-center gap-1.5">
                              {(["r", "w", "x"] as const).map((perm) => {
                                const on = chmodBits[scope][perm];
                                return (
                                  <button
                                    key={perm}
                                    type="button"
                                    onClick={() =>
                                      setChmodBits((prev) => ({
                                        ...prev,
                                        [scope]: {
                                          ...prev[scope],
                                          [perm]: !prev[scope][perm],
                                        },
                                      }))
                                    }
                                    className={`h-7 w-7 rounded-lg font-mono text-xs font-medium uppercase transition-colors ${
                                      on
                                        ? "bg-[#262522] text-white"
                                        : "border border-[#E5E5E0] bg-white text-[#666662]"
                                    }`}
                                  >
                                    {perm}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-2.5 font-mono text-xs">
                        <span className="text-[#141413]">{chmodResult.cmd}</span>
                        <span className="rounded-full bg-[#E6F3E7] px-2 py-0.5 text-[11px] text-[#205525]">
                          -{chmodResult.sym}
                        </span>
                      </div>
                    </div>
                  )}

                  {activeId === "security" && (
                    <div className="space-y-3">
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-[#666662]">
                          Input String
                        </label>
                        <input
                          type="text"
                          value={hashInput}
                          onChange={(e) => setHashInput(e.target.value)}
                          className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2 font-mono text-xs text-[#141413] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="space-y-2 rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3">
                        <div>
                          <div className="text-[10px] font-medium uppercase tracking-wider text-[#666662]">
                            SHA-256
                          </div>
                          <div className="mt-0.5 break-all font-mono text-[11.5px] text-[#141413]">
                            {hashResult.sha256}
                          </div>
                        </div>
                        <div className="border-t border-[#E5E5E0] pt-2">
                          <div className="text-[10px] font-medium uppercase tracking-wider text-[#666662]">
                            MD5
                          </div>
                          <div className="mt-0.5 break-all font-mono text-[11.5px] text-[#141413]">
                            {hashResult.md5}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeId === "data" && (
                    <div className="space-y-3">
                      <div>
                        <label className="mb-1 block text-[11px] font-medium text-[#666662]">
                          JSON Input
                        </label>
                        <textarea
                          rows={2}
                          value={jsonSnippet}
                          onChange={(e) => setJsonSnippet(e.target.value)}
                          spellCheck={false}
                          className="w-full resize-none rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-2.5 font-mono text-xs text-[#141413] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-[11px] font-medium text-[#666662]">
                            YAML Output
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyMini(yamlOutput)}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#141413]"
                          >
                            {copied ? (
                              <Check className="h-3 w-3 text-[#40AA4A]" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copied ? "Copied" : "Copy"}
                          </button>
                        </div>
                        <pre className="overflow-x-auto font-mono text-xs text-[#141413]">
                          {yamlOutput}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
