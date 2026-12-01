"use client";

import React, { useMemo, useState } from "react";
import JSON5 from "json5";
import YAML from "yaml";
import { parse as parseToml } from "smol-toml";
import convertXml from "xml-js";
import markdownit from "markdown-it";
import DOMPurify from "dompurify";
import {
  ErrorBanner,
  FieldLabel,
  SelectField,
  TextareaCopyable,
  TextArea,
  TextInput,
  ToggleSwitch,
  ToolCard,
} from "@/components/tools/ToolUI";
import { convert as convertList } from "@/lib/tool-services/list-converter/list-converter.models";
import type { SortOrder } from "@/lib/tool-services/list-converter/list-converter.types";

function jsonToTomlString(obj: unknown, prefix = ""): string {
  if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
    return JSON.stringify(obj);
  }
  const entries = Object.entries(obj as Record<string, unknown>);
  const primitives: string[] = [];
  const tables: string[] = [];
  for (const [k, v] of entries) {
    const safeKey = /^[A-Za-z0-9_-]+$/.test(k) ? k : JSON.stringify(k);
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      const section = prefix ? `${prefix}.${safeKey}` : safeKey;
      tables.push(`[${section}]\n${jsonToTomlString(v, section)}`);
    } else {
      primitives.push(`${safeKey} = ${JSON.stringify(v)}`);
    }
  }
  return [...primitives, ...tables].join("\n");
}

export function YamlToJsonTool() {
  const [input, setInput] = useState("name: KovaTools\nclientOnly: true\ntools:\n  - jwt\n  - json\n");
  const res = useMemo(() => {
    try {
      const obj = YAML.parse(input);
      return { value: obj !== undefined ? JSON.stringify(obj, null, 2) : "", error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid YAML" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="YAML input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="JSON output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.json" />
      </ToolCard>
    </div>
  );
}

export function YamlToTomlTool() {
  const [input, setInput] = useState("app:\n  name: KovaTools\n  port: 3000\n");
  const res = useMemo(() => {
    try {
      const obj = YAML.parse(input);
      return { value: obj ? jsonToTomlString(obj) : "", error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid YAML" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="YAML input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="TOML output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.toml" />
      </ToolCard>
    </div>
  );
}

export function JsonToYamlTool() {
  const [input, setInput] = useState('{\n  "name": "KovaTools",\n  "local": true,\n  "tools": 86\n}');
  const res = useMemo(() => {
    try {
      const obj = JSON5.parse(input);
      return { value: YAML.stringify(obj), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="JSON input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="YAML output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.yaml" />
      </ToolCard>
    </div>
  );
}

export function JsonToTomlTool() {
  const [input, setInput] = useState('{\n  "app": {\n    "name": "KovaTools",\n    "port": 3000\n  }\n}');
  const res = useMemo(() => {
    try {
      const obj = JSON5.parse(input);
      return { value: jsonToTomlString(obj), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="JSON input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="TOML output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.toml" />
      </ToolCard>
    </div>
  );
}

export function ListConverterTool() {
  const [input, setInput] = useState("apple\nbanana\napple\ncherry\ndate");
  const [lowerCase, setLowerCase] = useState(false);
  const [trimItems, setTrimItems] = useState(true);
  const [removeDuplicates, setRemoveDuplicates] = useState(true);
  const [reverseList, setReverseList] = useState(false);
  const [keepLineBreaks, setKeepLineBreaks] = useState(true);
  const [sortList, setSortList] = useState<string>("asc");
  const [separator, setSeparator] = useState(", ");
  const [itemPrefix, setItemPrefix] = useState('"');
  const [itemSuffix, setItemSuffix] = useState('"');
  const [listPrefix, setListPrefix] = useState("[");
  const [listSuffix, setListSuffix] = useState("]");

  const output = useMemo(
    () =>
      convertList(input, {
        lowerCase,
        trimItems,
        removeDuplicates,
        reverseList,
        keepLineBreaks,
        sortList: sortList === "none" ? null : (sortList as SortOrder),
        separator,
        itemPrefix,
        itemSuffix,
        listPrefix,
        listSuffix,
      }),
    [
      input,
      lowerCase,
      trimItems,
      removeDuplicates,
      reverseList,
      keepLineBreaks,
      sortList,
      separator,
      itemPrefix,
      itemSuffix,
      listPrefix,
      listSuffix,
    ]
  );

  return (
    <ToolCard>
      <div className="grid gap-3 sm:grid-cols-3">
        <ToggleSwitch label="Trim items" checked={trimItems} onChange={setTrimItems} />
        <ToggleSwitch label="Remove duplicates" checked={removeDuplicates} onChange={setRemoveDuplicates} />
        <ToggleSwitch label="Lowercase" checked={lowerCase} onChange={setLowerCase} />
        <ToggleSwitch label="Reverse list" checked={reverseList} onChange={setReverseList} />
        <ToggleSwitch label="Keep line breaks" checked={keepLineBreaks} onChange={setKeepLineBreaks} />
        <SelectField
          label="Sort order"
          value={sortList}
          onChange={setSortList}
          options={[
            { label: "Ascending (A–Z)", value: "asc" },
            { label: "Descending (Z–A)", value: "desc" },
            { label: "None", value: "none" },
          ]}
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-5">
        <div>
          <FieldLabel>Separator</FieldLabel>
          <TextInput value={separator} onChange={setSeparator} mono />
        </div>
        <div>
          <FieldLabel>Item prefix</FieldLabel>
          <TextInput value={itemPrefix} onChange={setItemPrefix} mono />
        </div>
        <div>
          <FieldLabel>Item suffix</FieldLabel>
          <TextInput value={itemSuffix} onChange={setItemSuffix} mono />
        </div>
        <div>
          <FieldLabel>List prefix</FieldLabel>
          <TextInput value={listPrefix} onChange={setListPrefix} mono />
        </div>
        <div>
          <FieldLabel>List suffix</FieldLabel>
          <TextInput value={listSuffix} onChange={setListSuffix} mono />
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div>
          <FieldLabel>Input list (one item per line)</FieldLabel>
          <TextArea value={input} onChange={setInput} rows={8} />
        </div>
        <TextareaCopyable value={output} label="Transformed list" rows={8} />
      </div>
    </ToolCard>
  );
}

export function TomlToJsonTool() {
  const [input, setInput] = useState('[app]\nname = "KovaTools"\nport = 3000\n');
  const res = useMemo(() => {
    try {
      return { value: JSON.stringify(parseToml(input), null, 2), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid TOML" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="TOML input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="JSON output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.json" />
      </ToolCard>
    </div>
  );
}

export function TomlToYamlTool() {
  const [input, setInput] = useState('[app]\nname = "KovaTools"\nport = 3000\n');
  const res = useMemo(() => {
    try {
      return { value: YAML.stringify(parseToml(input)), error: "" };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid TOML" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="TOML input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="YAML output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.yaml" />
      </ToolCard>
    </div>
  );
}

export function XmlToJsonTool() {
  const [input, setInput] = useState("<kova><tool>jwt</tool><local>true</local></kova>");
  const res = useMemo(() => {
    try {
      return {
        value: JSON.stringify(convertXml.xml2js(input, { compact: true }), null, 2),
        error: "",
      };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid XML" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="XML input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="JSON output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.json" />
      </ToolCard>
    </div>
  );
}

export function JsonToXmlTool() {
  const [input, setInput] = useState('{\n  "kova": {\n    "tool": "jwt",\n    "local": true\n  }\n}');
  const res = useMemo(() => {
    try {
      const js = JSON5.parse(input);
      return {
        value: convertXml.js2xml(js, { compact: true, spaces: 2 }),
        error: "",
      };
    } catch (e) {
      return { value: "", error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [input]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="JSON input">
        <TextArea value={input} onChange={setInput} rows={10} />
      </ToolCard>
      <ToolCard title="XML output">
        <ErrorBanner message={res.error} />
        <TextareaCopyable value={res.value} rows={10} downloadFilename="converted.xml" />
      </ToolCard>
    </div>
  );
}

export function MarkdownToHtmlTool() {
  const [mdInput, setMdInput] = useState(
    "# KovaTools\n\nWrite **Markdown** and inspect sanitized HTML.\n\n- Client-side\n- Fast\n- Zero tracking\n\n```ts\nconst local = true;\n```"
  );

  const md = useMemo(() => markdownit({ html: false, linkify: true, typographer: true }), []);
  const htmlOutput = useMemo(() => {
    const rendered = md.render(mdInput);
    if (typeof window !== "undefined") {
      return DOMPurify.sanitize(rendered);
    }
    return rendered;
  }, [md, mdInput]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Markdown">
        <TextArea value={mdInput} onChange={setMdInput} rows={12} />
      </ToolCard>
      <div className="space-y-4">
        <ToolCard title="Rendered Preview">
          <div
            className="prose prose-sm max-w-none text-[#141413] [&_h1]:text-xl [&_h1]:font-semibold [&_pre]:rounded-xl [&_pre]:bg-[#F1F1EE] [&_pre]:p-3 [&_ul]:list-disc [&_ul]:pl-5"
            dangerouslySetInnerHTML={{ __html: htmlOutput }}
          />
        </ToolCard>
        <ToolCard title="HTML Source">
          <TextareaCopyable value={htmlOutput} rows={6} downloadFilename="output.html" />
        </ToolCard>
      </div>
    </div>
  );
}
