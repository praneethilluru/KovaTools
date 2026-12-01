"use client";

import React, { useEffect, useMemo, useState } from "react";
import { diffLines } from "diff";
import figlet from "figlet";
import unicodeEmoji from "unicode-emoji-json";
import emojilib from "emojilib";
import { parsePhoneNumber } from "libphonenumber-js";
import { extractIBAN, friendlyFormatIBAN, isQRIBAN, validateIBAN } from "ibantools";
import { RefreshCw } from "lucide-react";
import {
  CopyButton,
  ErrorBanner,
  FieldLabel,
  InputCopyable,
  SelectField,
  TextareaCopyable,
  TextArea,
  TextInput,
  ToggleSwitch,
  ToolCard,
} from "@/components/tools/ToolUI";
import { generateLoremIpsum } from "@/lib/tool-services/lorem-ipsum-generator/lorem-ipsum-generator.service";
import { getStringSizeInBytes } from "@/lib/tool-services/text-statistics/text-statistics.service";
import { generateNumeronym } from "@/lib/tool-services/numeronym-generator/numeronym-generator.service";

export function LoremIpsumGeneratorTool() {
  const [paragraphs, setParagraphs] = useState(2);
  const [sentencesPerParagraph, setSentencesPerParagraph] = useState(4);
  const [wordsPerSentence, setWordsPerSentence] = useState(8);
  const [startWithLoremIpsum, setStartWithLoremIpsum] = useState(true);
  const [asHTML, setAsHTML] = useState(false);
  const [seed, setSeed] = useState(0);

  const text = useMemo(() => {
    void seed;
    return generateLoremIpsum({
      paragraphCount: paragraphs,
      sentencePerParagraph: sentencesPerParagraph,
      wordCount: wordsPerSentence,
      startWithLoremIpsum,
      asHTML,
    });
  }, [paragraphs, sentencesPerParagraph, wordsPerSentence, startWithLoremIpsum, asHTML, seed]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <FieldLabel>Paragraphs</FieldLabel>
          <TextInput
            type="number"
            value={paragraphs}
            onChange={(v) => setParagraphs(Math.max(1, Math.min(20, Number(v) || 1)))}
          />
        </div>
        <div>
          <FieldLabel>Sentences per paragraph</FieldLabel>
          <TextInput
            type="number"
            value={sentencesPerParagraph}
            onChange={(v) => setSentencesPerParagraph(Math.max(1, Math.min(20, Number(v) || 1)))}
          />
        </div>
        <div>
          <FieldLabel>Words per sentence</FieldLabel>
          <TextInput
            type="number"
            value={wordsPerSentence}
            onChange={(v) => setWordsPerSentence(Math.max(2, Math.min(40, Number(v) || 5)))}
          />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <ToggleSwitch
          label="Start with 'Lorem ipsum...'"
          checked={startWithLoremIpsum}
          onChange={setStartWithLoremIpsum}
        />
        <ToggleSwitch label="Format as HTML" checked={asHTML} onChange={setAsHTML} />
      </div>

      <div className="mt-5">
        <TextareaCopyable value={text} label="Generated Lorem Ipsum" rows={8} />
      </div>

      <button
        type="button"
        onClick={() => setSeed((s) => s + 1)}
        className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Regenerate
      </button>
    </ToolCard>
  );
}

export function TextStatisticsTool() {
  const [text, setText] = useState(
    "KovaTools runs every text analyzer and converter locally in your browser."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
    const bytes = getStringSizeInBytes(text);
    return { chars: text.length, words, lines, bytes };
  }, [text]);

  return (
    <ToolCard>
      <FieldLabel>Your text</FieldLabel>
      <TextArea value={text} onChange={setText} rows={6} />

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
          <div className="text-[11px] text-[#666662]">Characters</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#141413]">
            {stats.chars}
          </div>
        </div>
        <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
          <div className="text-[11px] text-[#666662]">Words</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#141413]">
            {stats.words}
          </div>
        </div>
        <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
          <div className="text-[11px] text-[#666662]">Lines</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#141413]">
            {stats.lines}
          </div>
        </div>
        <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5">
          <div className="text-[11px] text-[#666662]">Byte size</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#141413]">
            {stats.bytes} B
          </div>
        </div>
      </div>
    </ToolCard>
  );
}

const ALL_EMOJIS = Object.entries(unicodeEmoji).map(([emoji, info]) => ({
  emoji,
  name: info.name,
  group: info.group,
  keywords: (emojilib as Record<string, string[]>)[emoji] ?? [],
}));

export function EmojiPickerTool() {
  const [search, setSearch] = useState("");
  const [copiedEmoji, setCopiedEmoji] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = q
      ? ALL_EMOJIS.filter(
          (e) =>
            e.name.toLowerCase().includes(q) ||
            e.group.toLowerCase().includes(q) ||
            e.keywords.some((k) => k.toLowerCase().includes(q))
        )
      : ALL_EMOJIS;
    return list.slice(0, 120);
  }, [search]);

  const handleCopy = async (emoji: string) => {
    try {
      await navigator.clipboard.writeText(emoji);
      setCopiedEmoji(emoji);
      setTimeout(() => setCopiedEmoji(""), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <ToolCard>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-[240px] flex-1">
          <FieldLabel>Search emojis</FieldLabel>
          <TextInput
            value={search}
            onChange={setSearch}
            placeholder="Search by keyword (e.g. rocket, lock, check, sparkle)..."
          />
        </div>
        {copiedEmoji && (
          <span className="rounded-full bg-[#E6F3E7] px-3 py-1.5 text-xs font-medium text-[#205525]">
            Copied {copiedEmoji}
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-8">
        {filtered.map((item) => {
          const codePoint = item.emoji
            .codePointAt(0)
            ?.toString(16)
            .toUpperCase();
          return (
            <button
              key={item.emoji}
              type="button"
              onClick={() => handleCopy(item.emoji)}
              title={`${item.name} (U+${codePoint})`}
              className="flex flex-col items-center rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-2.5 transition-colors hover:border-[#141413]/25 hover:bg-white"
            >
              <span className="text-2xl">{item.emoji}</span>
              <span className="mt-1 w-full truncate text-center font-mono text-[10px] text-[#666662]">
                U+{codePoint}
              </span>
            </button>
          );
        })}
      </div>
    </ToolCard>
  );
}

export function StringObfuscatorTool() {
  const [input, setInput] = useState("kova_live_9834712093847_secret");
  const [keepFirst, setKeepFirst] = useState(5);
  const [keepLast, setKeepLast] = useState(4);
  const [keepSpace, setKeepSpace] = useState(true);
  const [replacementChar, setReplacementChar] = useState("*");

  const obfuscated = useMemo(() => {
    const ch = replacementChar || "*";
    return input
      .split("")
      .map((c, idx, arr) => {
        if (keepSpace && c === " ") return " ";
        if (idx < keepFirst || idx >= arr.length - keepLast) return c;
        return ch;
      })
      .join("");
  }, [input, keepFirst, keepLast, keepSpace, replacementChar]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>String to obfuscate</FieldLabel>
          <TextInput value={input} onChange={setInput} mono />
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          <div>
            <FieldLabel>Keep first</FieldLabel>
            <TextInput
              type="number"
              value={keepFirst}
              onChange={(v) => setKeepFirst(Math.max(0, Number(v) || 0))}
            />
          </div>
          <div>
            <FieldLabel>Keep last</FieldLabel>
            <TextInput
              type="number"
              value={keepLast}
              onChange={(v) => setKeepLast(Math.max(0, Number(v) || 0))}
            />
          </div>
          <div>
            <FieldLabel>Mask char</FieldLabel>
            <TextInput
              value={replacementChar}
              onChange={(v) => setReplacementChar(v.slice(0, 1))}
              mono
            />
          </div>
          <div className="flex items-end">
            <ToggleSwitch
              label="Keep spaces"
              checked={keepSpace}
              onChange={setKeepSpace}
            />
          </div>
        </div>
        <InputCopyable label="Obfuscated string" value={obfuscated} />
      </div>
    </ToolCard>
  );
}

export function TextDiffTool() {
  const [left, setLeft] = useState("KovaTools v1.0\nClient-side execution\nZero tracking");
  const [right, setRight] = useState("KovaTools v2.0\n100% client-side execution\nZero tracking\n86+ tools");

  const chunks = useMemo(() => diffLines(left, right), [left, right]);

  return (
    <ToolCard>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <FieldLabel>Original text</FieldLabel>
          <TextArea value={left} onChange={setLeft} rows={6} />
        </div>
        <div>
          <FieldLabel>Modified text</FieldLabel>
          <TextArea value={right} onChange={setRight} rows={6} />
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-3 font-mono text-xs">
        {chunks.map((part, idx) =>
          part.value
            .split("\n")
            .filter((line, i, arr) => !(i === arr.length - 1 && line === ""))
            .map((line, lIdx) => (
              <div
                key={`${idx}-${lIdx}`}
                className={`rounded px-2.5 py-1 whitespace-pre-wrap ${
                  part.added
                    ? "bg-[#E6F3E7] text-[#205525]"
                    : part.removed
                    ? "bg-[#FEE2E2] text-[#991B1B]"
                    : "text-[#666662]"
                }`}
              >
                {part.added ? "+ " : part.removed ? "- " : "  "}
                {line}
              </div>
            ))
        )}
      </div>
    </ToolCard>
  );
}

export function NumeronymGeneratorTool() {
  const [word, setWord] = useState("internationalization");
  const numeronym = useMemo(() => generateNumeronym(word), [word]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Word to convert</FieldLabel>
          <TextInput value={word} onChange={setWord} />
        </div>
        <InputCopyable label="Numeronym" value={numeronym} />
      </div>
    </ToolCard>
  );
}

const ASCII_FONTS = [
  "Standard",
  "Banner",
  "Big",
  "Block",
  "Doom",
  "Ghost",
  "Slant",
  "Small",
  "Speed",
  "Shadow",
];

export function AsciiTextDrawerTool() {
  const [text, setText] = useState("KovaTools");
  const [font, setFont] = useState("Standard");
  const [width, setWidth] = useState(80);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    figlet.defaults({ fontPath: "https://unpkg.com/figlet@1.6.0/fonts/" });
    figlet.text(
      text || " ",
      { font: font as figlet.Fonts, width, whitespaceBreak: true },
      (err, rendered) => {
        if (!active) return;
        if (err) {
          setError("Could not load Figlet font (offline or unavailable).");
        } else {
          setError("");
          setOutput(rendered ?? "");
        }
      }
    );
    return () => {
      active = false;
    };
  }, [text, font, width]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <FieldLabel>Your text</FieldLabel>
          <TextInput value={text} onChange={setText} />
        </div>
        <SelectField
          label="Font"
          value={font}
          onChange={setFont}
          options={ASCII_FONTS}
        />
        <div>
          <FieldLabel>Width</FieldLabel>
          <TextInput
            type="number"
            value={width}
            onChange={(v) => setWidth(Math.max(20, Math.min(160, Number(v) || 80)))}
          />
        </div>
      </div>

      <div className="mt-4">
        <ErrorBanner message={error} />
      </div>
      <div className="mt-4">
        <TextareaCopyable value={output} label="ASCII Art Output" rows={10} />
      </div>
    </ToolCard>
  );
}

export function PhoneParserAndFormatterTool() {
  const [phone, setPhone] = useState("+1 415 555 2671");
  const [defaultCountry, setDefaultCountry] = useState("US");

  const parsed = useMemo(() => {
    try {
      const p = parsePhoneNumber(phone, defaultCountry as "US");
      return {
        error: "",
        valid: p.isValid(),
        rows: [
          { label: "Country", value: p.country || "Unknown" },
          { label: "Country calling code", value: `+${p.countryCallingCode}` },
          { label: "Is valid", value: p.isValid() ? "Yes" : "No" },
          { label: "Is possible", value: p.isPossible() ? "Yes" : "No" },
          { label: "Type", value: p.getType() || "Unknown" },
          { label: "International", value: p.formatInternational() },
          { label: "National", value: p.formatNational() },
          { label: "E.164", value: p.format("E.164") },
          { label: "RFC3966 URI", value: p.getURI() },
        ],
      };
    } catch {
      return { error: "Invalid phone number", valid: false, rows: [] };
    }
  }, [phone, defaultCountry]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
        <SelectField
          label="Default country"
          value={defaultCountry}
          onChange={setDefaultCountry}
          options={["US", "IN", "GB", "FR", "DE", "CA", "AU", "JP"]}
        />
        <div>
          <FieldLabel>Phone number</FieldLabel>
          <TextInput value={phone} onChange={setPhone} mono />
        </div>
      </div>

      <div className="mt-3">
        <ErrorBanner message={parsed.error} />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {parsed.rows.map((r) => (
          <InputCopyable key={r.label} label={r.label} value={r.value} />
        ))}
      </div>
    </ToolCard>
  );
}

export function IbanValidatorAndParserTool() {
  const [iban, setIban] = useState("FR7630006000011234567890189");

  const info = useMemo(() => {
    const clean = iban.replace(/\s+/g, "").toUpperCase();
    const res = validateIBAN(clean);
    const extracted = extractIBAN(clean);
    return {
      valid: res.valid,
      isQr: isQRIBAN(clean),
      countryCode: extracted.countryCode || "—",
      bban: extracted.bban || "—",
      friendly: friendlyFormatIBAN(clean) || clean,
    };
  }, [iban]);

  return (
    <ToolCard>
      <FieldLabel>IBAN number</FieldLabel>
      <TextInput value={iban} onChange={setIban} mono />

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <InputCopyable label="Is IBAN valid?" value={info.valid ? "Yes" : "No"} />
        <InputCopyable label="Country code" value={info.countryCode} />
        <InputCopyable label="BBAN" value={info.bban} />
        <InputCopyable label="QR-IBAN" value={info.isQr ? "Yes" : "No"} />
        <InputCopyable label="Friendly format" value={info.friendly} />
      </div>
    </ToolCard>
  );
}
