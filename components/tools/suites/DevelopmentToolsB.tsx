"use client";

import React, { useMemo, useState } from "react";
import JSON5 from "json5";
import YAML from "yaml";
import { normalizeEmail } from "email-normalizer";
import { RefreshCw } from "lucide-react";
import {
  CopyButton,
  ErrorBanner,
  FieldLabel,
  InputCopyable,
  TextareaCopyable,
  TextArea,
  TextInput,
  ToggleSwitch,
  ToolCard,
} from "@/components/tools/ToolUI";
import { convertArrayToCsv } from "@/lib/tool-services/json-to-csv/json-to-csv.service";
import { formatXml, isValidXML } from "@/lib/tool-services/xml-formatter/xml-formatter.service";
import { generatePort } from "@/lib/tool-services/random-port-generator/random-port-generator.model";

export function JsonToCsvTool() {
  const [input, setInput] = useState(
    '[\n  { "id": 1, "name": "KovaTools", "mode": "local" },\n  { "id": 2, "name": "JWT Parser", "mode": "client" }\n]'
  );

  const res = useMemo(() => {
    try {
      const parsed = JSON5.parse(input);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      return { value: convertArrayToCsv({ array: arr }), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid JSON array" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="JSON array">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="CSV output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="data.csv" />
      </ToolCard>
    </div>
  );
}

export function XmlFormatterTool() {
  const [input, setInput] = useState(
    '<kovaTools><tool name="jwt">local</tool><tool name="json">fast</tool></kovaTools>'
  );
  const [collapseContent, setCollapseContent] = useState(true);
  const [indentSize, setIndentSize] = useState(2);

  const valid = useMemo(() => isValidXML(input), [input]);
  const formatted = useMemo(() => {
    if (!valid) return "";
    return formatXml(input, {
      collapseContent,
      indentation: " ".repeat(Math.max(0, indentSize)),
      lineSeparator: "\n",
    });
  }, [input, collapseContent, indentSize, valid]);

  return (
    <ToolCard>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <ToggleSwitch
          label="Collapse content"
          checked={collapseContent}
          onChange={setCollapseContent}
        />
        <div>
          <FieldLabel>Indent size</FieldLabel>
          <TextInput
            type="number"
            value={indentSize}
            onChange={(v) => setIndentSize(Math.max(0, Math.min(8, Number(v) || 2)))}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <FieldLabel>Your XML</FieldLabel>
          <TextArea value={input} onChange={setInput} rows={10} />
          {!valid && (
            <div className="mt-2">
              <ErrorBanner message="Invalid XML syntax" />
            </div>
          )}
        </div>
        <TextareaCopyable
          value={formatted}
          label="Formatted XML"
          rows={10}
          downloadFilename="formatted.xml"
        />
      </div>
    </ToolCard>
  );
}

export function YamlPrettifyTool() {
  const [input, setInput] = useState("service: kovatools\nports:\n- 3000\n- 8443\nlocal: true\n");
  const [sortKeys, setSortKeys] = useState(false);
  const [indent, setIndent] = useState(2);

  const res = useMemo(() => {
    try {
      const parsed = YAML.parse(input);
      return {
        value: YAML.stringify(parsed, { sortMapEntries: sortKeys, indent }),
        error: "",
      };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid YAML" };
    }
  }, [input, sortKeys, indent]);

  return (
    <ToolCard>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <ToggleSwitch label="Sort keys" checked={sortKeys} onChange={setSortKeys} />
        <div>
          <FieldLabel>Indent size</FieldLabel>
          <TextInput
            type="number"
            value={indent}
            onChange={(v) => setIndent(Math.max(1, Math.min(10, Number(v) || 2)))}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <FieldLabel>Your YAML</FieldLabel>
          <TextArea value={input} onChange={setInput} rows={10} />
        </div>
        <div>
          <ErrorBanner message={res.error} />
          <TextareaCopyable
            value={res.value}
            label="Prettified YAML"
            rows={10}
            downloadFilename="formatted.yaml"
          />
        </div>
      </div>
    </ToolCard>
  );
}

const GIT_SECTIONS = [
  {
    title: "Configuration",
    items: [
      { desc: "Set global author name", cmd: 'git config --global user.name "[name]"' },
      { desc: "Set global author email", cmd: 'git config --global user.email "[email]"' },
    ],
  },
  {
    title: "Get Started",
    items: [
      { desc: "Create a new git repository", cmd: "git init" },
      { desc: "Clone an existing repository", cmd: "git clone [url]" },
    ],
  },
  {
    title: "Commit & Amend",
    items: [
      { desc: "Commit all tracked changes", cmd: 'git commit -am "[message]"' },
      { desc: "Add modifications to last commit", cmd: "git commit --amend --no-edit" },
      { desc: "Change last commit message", cmd: "git commit --amend" },
    ],
  },
  {
    title: "Undo & Reset",
    items: [
      { desc: "Undo last commit and keep changes", cmd: "git reset HEAD~1" },
      { desc: "Undo last commit and discard changes", cmd: "git reset HEAD~1 --hard" },
      { desc: "Reset branch to remote state", cmd: "git fetch origin && git reset --hard origin/[branch]" },
      { desc: "Rename master branch to main", cmd: "git branch -m master main" },
    ],
  },
];

export function GitMemoTool() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {GIT_SECTIONS.map((sec) => (
        <ToolCard key={sec.title} title={sec.title}>
          <div className="space-y-3">
            {sec.items.map((item) => (
              <InputCopyable key={item.cmd} label={item.desc} value={item.cmd} />
            ))}
          </div>
        </ToolCard>
      ))}
    </div>
  );
}

const REGEX_CHEATSHEET = [
  {
    title: "Character Classes",
    rows: [
      [".", "Any character except newline"],
      ["\\d / \\D", "Digit [0-9] / Non-digit [^0-9]"],
      ["\\w / \\W", "Word [A-Za-z0-9_] / Non-word"],
      ["\\s / \\S", "Whitespace / Non-whitespace"],
      ["[xyz] / [^xyz]", "Any of x, y, z / None of x, y, z"],
    ],
  },
  {
    title: "Quantifiers & Anchors",
    rows: [
      ["^ / $", "Start / End of string"],
      ["\\b", "Word boundary"],
      ["* / + / ?", "0+ / 1+ / 0 or 1"],
      ["{n} / {n,m}", "Exactly n / Between n and m"],
    ],
  },
  {
    title: "Groups & Lookarounds",
    rows: [
      ["(foo)", "Capturing group"],
      ["(?:foo)", "Non-capturing group"],
      ["foo(?=bar)", "Positive lookahead"],
      ["foo(?!bar)", "Negative lookahead"],
      ["(?<=bar)foo", "Positive lookbehind"],
    ],
  },
];

export function RegexMemoTool() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {REGEX_CHEATSHEET.map((group) => (
        <ToolCard key={group.title} title={group.title}>
          <div className="divide-y divide-[#F1F1EE]">
            {group.rows.map(([expr, desc]) => (
              <div key={expr} className="flex items-center justify-between gap-3 py-2.5 text-xs">
                <code className="rounded bg-[#F1F1EE] px-2 py-0.5 font-mono font-medium text-[#141413]">
                  {expr}
                </code>
                <span className="text-right text-[#666662]">{desc}</span>
              </div>
            ))}
          </div>
        </ToolCard>
      ))}
    </div>
  );
}

export function RandomPortGeneratorTool() {
  const [port, setPort] = useState(() => generatePort());

  return (
    <ToolCard>
      <div className="flex flex-col items-center gap-5 py-6 text-center">
        <div className="text-xs font-medium uppercase tracking-wider text-[#666662]">
          Random non-privileged port (1024–65535)
        </div>
        <div className="font-mono text-5xl font-semibold tracking-tight text-[#141413]">
          {port}
        </div>
        <div className="flex gap-2.5">
          <CopyButton value={String(port)} label="Copy port" />
          <button
            type="button"
            onClick={() => setPort(generatePort())}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
      </div>
    </ToolCard>
  );
}

export function EmailNormalizerTool() {
  const [emails, setEmails] = useState(
    "a.lex.dev+alerts@gmail.com\nKova.Tools+dev@googlemail.com"
  );

  const normalized = useMemo(() => {
    if (!emails.trim()) return "";
    return emails
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((email) => {
        try {
          return normalizeEmail({ email });
        } catch {
          return `Unable to parse: ${email}`;
        }
      })
      .join("\n");
  }, [emails]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Raw emails (one per line)">
        <TextArea value={emails} onChange={setEmails} rows={8} />
      </ToolCard>
      <ToolCard title="Normalized emails">
        <TextareaCopyable value={normalized} rows={8} />
      </ToolCard>
    </div>
  );
}
