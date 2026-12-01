"use client";

import React, { useMemo, useState } from "react";
import { format as formatSQL, type SqlLanguage } from "sql-formatter";
import { composerize } from "composerize-ts";
import cronstrue from "cronstrue";
import { isValidCron } from "cron-validator";
import JSON5 from "json5";
import {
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
import { matchRegex } from "@/lib/tool-services/regex-tester/regex-tester.service";
import {
  computeChmodOctalRepresentation,
  computeChmodSymbolicRepresentation,
} from "@/lib/tool-services/chmod-calculator/chmod-calculator.service";
import type { Permissions } from "@/lib/tool-services/chmod-calculator/chmod-calculator.types";
import { formatJson } from "@/lib/tool-services/json-viewer/json.models";

export function RegexTesterTool() {
  const [pattern, setPattern] = useState("(?:[a-z0-9._%+-]+)@(?:[a-z0-9.-]+\\.[a-z]{2,})");
  const [text, setText] = useState(
    "Contact support@kovatools.dev or security@kovatools.dev for local details."
  );
  const [flags, setFlags] = useState({ g: true, i: true, m: false, s: false, u: false, d: true });

  const flagStr = useMemo(
    () =>
      Object.entries(flags)
        .filter(([, v]) => v)
        .map(([k]) => k)
        .join(""),
    [flags]
  );

  const matches = useMemo(() => {
    if (!pattern) return { list: [], error: "" };
    try {
      const f = flagStr.includes("d") ? flagStr : `${flagStr}d`;
      return { list: matchRegex(pattern, text, f), error: "" };
    } catch (e) {
      return { list: [], error: e instanceof Error ? e.message : "Invalid regex" };
    }
  }, [pattern, text, flagStr]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Regular expression</FieldLabel>
          <TextInput value={pattern} onChange={setPattern} mono />
        </div>

        <div className="grid gap-2 sm:grid-cols-5">
          {(["g", "i", "m", "s", "u"] as const).map((flag) => (
            <ToggleSwitch
              key={flag}
              label={`Flag /${flag}`}
              checked={flags[flag]}
              onChange={(val) => setFlags((prev) => ({ ...prev, [flag]: val }))}
            />
          ))}
        </div>

        <div>
          <FieldLabel>Test text</FieldLabel>
          <TextArea value={text} onChange={setText} rows={5} />
        </div>

        <ErrorBanner message={matches.error} />

        <div className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4">
          <div className="mb-2 text-xs font-semibold text-[#141413]">
            Matches ({matches.list.length})
          </div>
          {matches.list.length === 0 ? (
            <p className="text-xs text-[#666662]">No matches found.</p>
          ) : (
            <div className="space-y-2">
              {matches.list.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E5E5E0] bg-white p-3 font-mono text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#164F6B]">Match #{idx + 1}</span>
                    <span className="text-[#666662]">
                      index {m.index}..{m.index + m.value.length}
                    </span>
                  </div>
                  <div className="mt-1 break-all text-[#141413]">{m.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ToolCard>
  );
}

export function SqlPrettifyTool() {
  const [sql, setSql] = useState(
    "select id,email,created_at from users where active=true and role='admin' order by created_at desc;"
  );
  const [dialect, setDialect] = useState<SqlLanguage>("postgresql");
  const [keywordCase, setKeywordCase] = useState<"upper" | "lower" | "preserve">("upper");

  const formatted = useMemo(() => {
    try {
      return {
        value: formatSQL(sql, { language: dialect, keywordCase }),
        error: "",
      };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Unable to format SQL" };
    }
  }, [sql, dialect, keywordCase]);

  return (
    <ToolCard>
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <SelectField
          label="SQL Dialect"
          value={dialect}
          onChange={setDialect}
          options={[
            { label: "Standard SQL", value: "sql" },
            { label: "PostgreSQL", value: "postgresql" },
            { label: "MySQL", value: "mysql" },
            { label: "SQLite", value: "sqlite" },
            { label: "GCP BigQuery", value: "bigquery" },
            { label: "MariaDB", value: "mariadb" },
            { label: "Transact-SQL", value: "transactsql" },
            { label: "Oracle PL/SQL", value: "plsql" },
          ]}
        />
        <SelectField
          label="Keyword case"
          value={keywordCase}
          onChange={setKeywordCase}
          options={[
            { label: "UPPERCASE", value: "upper" },
            { label: "lowercase", value: "lower" },
            { label: "Preserve", value: "preserve" },
          ]}
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <FieldLabel>SQL query</FieldLabel>
          <TextArea value={sql} onChange={setSql} rows={10} />
        </div>
        <div>
          <ErrorBanner message={formatted.error} />
          <TextareaCopyable
            value={formatted.value}
            label="Prettified SQL"
            rows={10}
            downloadFilename="query.sql"
          />
        </div>
      </div>
    </ToolCard>
  );
}

export function ChmodCalculatorTool() {
  const [permissions, setPermissions] = useState<Permissions>({
    owner: { read: true, write: true, execute: true },
    group: { read: true, write: false, execute: true },
    public: { read: true, write: false, execute: true },
  });

  const octal = useMemo(() => computeChmodOctalRepresentation({ permissions }), [permissions]);
  const symbolic = useMemo(
    () => computeChmodSymbolicRepresentation({ permissions }),
    [permissions]
  );

  const toggle = (
    scope: keyof Permissions,
    perm: keyof Permissions["owner"]
  ) => {
    setPermissions((prev) => ({
      ...prev,
      [scope]: { ...prev[scope], [perm]: !prev[scope][perm] },
    }));
  };

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-3">
        {(["owner", "group", "public"] as const).map((scope) => (
          <div
            key={scope}
            className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4"
          >
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#141413]">
              {scope}
            </div>
            <div className="space-y-2">
              {(["read", "write", "execute"] as const).map((perm) => (
                <ToggleSwitch
                  key={perm}
                  label={perm.charAt(0).toUpperCase() + perm.slice(1)}
                  checked={permissions[scope][perm]}
                  onChange={() => toggle(scope, perm)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <InputCopyable label="Octal" value={octal} />
        <InputCopyable label="Symbolic" value={symbolic} />
        <InputCopyable label="Command" value={`chmod ${octal} path`} />
      </div>
    </ToolCard>
  );
}

export function DockerRunToComposeTool() {
  const [cmd, setCmd] = useState(
    "docker run -d --name kova-web -p 8080:80 -v /var/data:/data:ro --restart unless-stopped nginx:alpine"
  );

  const result = useMemo(() => {
    try {
      const converted = composerize(cmd.trim());
      return { yaml: converted.yaml, error: "" };
    } catch (e) {
      return {
        yaml: "",
        error: e instanceof Error ? e.message : "Could not parse docker run command",
      };
    }
  }, [cmd]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Your docker run command</FieldLabel>
          <TextArea value={cmd} onChange={setCmd} rows={4} />
        </div>
        <ErrorBanner message={result.error} />
        <TextareaCopyable
          value={result.yaml}
          label="docker-compose.yml"
          rows={12}
          downloadFilename="docker-compose.yml"
        />
      </div>
    </ToolCard>
  );
}

export function CrontabGeneratorTool() {
  const [cron, setCron] = useState("40 * * * *");
  const [verbose, setVerbose] = useState(true);
  const [use24h, setUse24h] = useState(true);

  const info = useMemo(() => {
    const valid = isValidCron(cron.trim(), { seconds: true, allowBlankDay: true });
    if (!valid) return { valid: false, description: "Invalid cron expression" };
    try {
      const description = cronstrue.toString(cron.trim(), {
        verbose,
        use24HourTimeFormat: use24h,
        throwExceptionOnParseError: true,
      });
      return { valid: true, description };
    } catch {
      return { valid: false, description: "Invalid cron expression" };
    }
  }, [cron, verbose, use24h]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Cron expression</FieldLabel>
          <TextInput value={cron} onChange={setCron} mono />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <ToggleSwitch label="Verbose description" checked={verbose} onChange={setVerbose} />
          <ToggleSwitch label="24-hour time format" checked={use24h} onChange={setUse24h} />
        </div>

        <div
          className={`rounded-2xl border p-5 text-center ${
            info.valid
              ? "border-[#E5E5E0] bg-[#F7F7F5] text-[#141413]"
              : "border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]"
          }`}
        >
          <div className="text-lg font-medium">{info.description}</div>
        </div>

        <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-4 font-mono text-xs text-[#666662]">
          <div>* * * * * * (optional seconds)</div>
          <div className="mt-1">┬ ┬ ┬ ┬ ┬</div>
          <div>│ │ │ │ └─ day of week (0-6)</div>
          <div>│ │ │ └─── month (1-12)</div>
          <div>│ │ └───── day of month (1-31)</div>
          <div>│ └─────── hour (0-23)</div>
          <div>└───────── minute (0-59)</div>
        </div>
      </div>
    </ToolCard>
  );
}

export function JsonPrettifyTool() {
  const [raw, setRaw] = useState('{"hello":"world","foo":"bar","nested":{"ok":true}}');
  const [indent, setIndent] = useState(2);
  const [sortKeys, setSortKeys] = useState(true);

  const formatted = useMemo(() => {
    try {
      return {
        value: formatJson({ rawJson: raw, indentSize: indent, sortKeys }),
        error: "",
      };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [raw, indent, sortKeys]);

  return (
    <ToolCard>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <ToggleSwitch label="Sort keys alphabetically" checked={sortKeys} onChange={setSortKeys} />
        <div>
          <FieldLabel>Indent spaces</FieldLabel>
          <TextInput
            type="number"
            value={indent}
            onChange={(v) => setIndent(Math.max(0, Math.min(8, Number(v) || 2)))}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div>
          <FieldLabel>Raw JSON</FieldLabel>
          <TextArea value={raw} onChange={setRaw} rows={12} />
        </div>
        <div>
          <ErrorBanner message={formatted.error} />
          <TextareaCopyable
            value={formatted.value}
            label="Prettified JSON"
            rows={12}
            downloadFilename="formatted.json"
          />
        </div>
      </div>
    </ToolCard>
  );
}

export function JsonMinifyTool() {
  const [raw, setRaw] = useState('{\n  "hello": [\n    "world"\n  ]\n}');

  const minified = useMemo(() => {
    try {
      return { value: JSON.stringify(JSON5.parse(raw)), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [raw]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Your raw JSON">
        <TextArea value={raw} onChange={setRaw} rows={10} />
      </ToolCard>
      <ToolCard title="Minified JSON">
        <ErrorBanner message={minified.error} />
        <TextareaCopyable
          value={minified.value}
          rows={10}
          downloadFilename="minified.json"
        />
      </ToolCard>
    </div>
  );
}
