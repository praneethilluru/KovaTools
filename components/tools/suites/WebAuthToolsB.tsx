"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import mime from "mime-types";
import slugify from "@sindresorhus/slugify";
import { UAParser } from "ua-parser-js";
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
import { diff as diffJson } from "@/lib/tool-services/json-diff/json-diff.models";
import { decodeSafeLinksURL } from "@/lib/tool-services/safelink-decoder/safelink-decoder.service";

export function DeviceInformationTool() {
  const [info, setInfo] = useState<Array<{ label: string; value: string }>>([]);

  useEffect(() => {
    const update = () => {
      setInfo([
        { label: "Screen size", value: `${window.screen.availWidth} × ${window.screen.availHeight}` },
        { label: "Orientation", value: window.screen.orientation?.type ?? "unknown" },
        { label: "Orientation angle", value: `${window.screen.orientation?.angle ?? 0}°` },
        { label: "Color depth", value: `${window.screen.colorDepth} bit` },
        { label: "Pixel ratio", value: `${window.devicePixelRatio} dppx` },
        { label: "Window size", value: `${window.innerWidth} × ${window.innerHeight}` },
        { label: "Browser vendor", value: navigator.vendor || "—" },
        { label: "Languages", value: navigator.languages?.join(", ") || navigator.language },
        { label: "Platform", value: navigator.platform || "—" },
        { label: "User agent", value: navigator.userAgent },
      ]);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <ToolCard>
      <div className="grid gap-3 sm:grid-cols-2">
        {info.map((item) => (
          <InputCopyable key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </ToolCard>
  );
}

const MIME_EXTENSIONS = Object.keys(mime.extensions);
const MIME_TYPES_LIST = Object.keys(mime.types);

export function MimeTypesTool() {
  const [selectedMime, setSelectedMime] = useState("application/json");
  const [selectedExt, setSelectedExt] = useState("json");

  const extensionsForMime = useMemo(() => {
    const exts = mime.extensions[selectedMime];
    return exts ? exts.map((e) => `.${e}`).join(", ") : "None";
  }, [selectedMime]);

  const mimeForExt = useMemo(
    () => mime.lookup(selectedExt) || "Unknown",
    [selectedExt]
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="MIME type to extension">
        <div className="space-y-4">
          <SelectField
            label="Select MIME type"
            value={selectedMime}
            onChange={setSelectedMime}
            options={MIME_EXTENSIONS.slice(0, 300)}
          />
          <InputCopyable label="Extensions" value={extensionsForMime} />
        </div>
      </ToolCard>

      <ToolCard title="File extension to MIME type">
        <div className="space-y-4">
          <SelectField
            label="Select file extension"
            value={selectedExt}
            onChange={setSelectedExt}
            options={MIME_TYPES_LIST.slice(0, 300)}
          />
          <InputCopyable label="MIME Type" value={String(mimeForExt)} />
        </div>
      </ToolCard>
    </div>
  );
}

export function KeycodeInfoTool() {
  const [eventInfo, setEventInfo] = useState<{
    key: string;
    code: string;
    keyCode: number;
    location: number;
    modifiers: string[];
  } | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mods: string[] = [];
      if (e.metaKey) mods.push("Meta");
      if (e.ctrlKey) mods.push("Ctrl");
      if (e.altKey) mods.push("Alt");
      if (e.shiftKey) mods.push("Shift");
      setEventInfo({
        key: e.key,
        code: e.code,
        keyCode: e.keyCode,
        location: e.location,
        modifiers: mods,
      });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <ToolCard>
      <div className="rounded-2xl border border-dashed border-[#E5E5E0] bg-[#F7F7F5] py-10 text-center">
        <div className="text-xs font-medium uppercase tracking-wider text-[#666662]">
          Press any key on your keyboard
        </div>
        <div className="mt-3 font-mono text-4xl font-semibold text-[#141413]">
          {eventInfo ? eventInfo.key : "Waiting..."}
        </div>
      </div>

      {eventInfo && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <InputCopyable label="event.key" value={eventInfo.key} />
          <InputCopyable label="event.code" value={eventInfo.code} />
          <InputCopyable label="event.keyCode" value={String(eventInfo.keyCode)} />
          <InputCopyable
            label="Modifiers"
            value={eventInfo.modifiers.length ? eventInfo.modifiers.join(" + ") : "None"}
          />
        </div>
      )}
    </ToolCard>
  );
}

export function SlugifyStringTool() {
  const [input, setInput] = useState("KovaTools: Fast Local Developer Suite!");
  const slug = useMemo(() => slugify(input), [input]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Your string to slugify</FieldLabel>
          <TextInput value={input} onChange={setInput} />
        </div>
        <InputCopyable label="Generated slug" value={slug} />
      </div>
    </ToolCard>
  );
}

export function HtmlWysiwygEditorTool() {
  const editorRef = useRef<HTMLDivElement>(null);
  const [html, setHtml] = useState(
    "<h2>Hello from KovaTools</h2><p>Edit this <strong>rich text</strong> block and copy clean HTML below.</p><ul><li>Bold, italic, underline</li><li>Lists & headings</li></ul>"
  );

  const exec = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    if (editorRef.current) setHtml(editorRef.current.innerHTML);
  };

  return (
    <ToolCard>
      <div className="mb-3 flex flex-wrap gap-1.5 border-b border-[#F1F1EE] pb-3">
        {[
          { label: "Bold", cmd: "bold" },
          { label: "Italic", cmd: "italic" },
          { label: "Underline", cmd: "underline" },
          { label: "H2", cmd: "formatBlock", val: "H2" },
          { label: "Paragraph", cmd: "formatBlock", val: "P" },
          { label: "Bullet List", cmd: "insertUnorderedList" },
          { label: "Numbered List", cmd: "insertOrderedList" },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => exec(btn.cmd, btn.val)}
            className="rounded-full border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-1 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => setHtml(e.currentTarget.innerHTML)}
        dangerouslySetInnerHTML={{ __html: html }}
        className="min-h-[180px] rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4 text-sm text-[#141413] focus:bg-white focus:outline-none [&_h2]:text-lg [&_h2]:font-semibold [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
      />

      <div className="mt-5">
        <TextareaCopyable value={html} label="Generated HTML source" rows={6} />
      </div>
    </ToolCard>
  );
}

export function UserAgentParserTool() {
  const [ua, setUa] = useState(() =>
    typeof navigator !== "undefined"
      ? navigator.userAgent
      : "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36"
  );

  const info = useMemo(() => new UAParser(ua).getResult(), [ua]);

  return (
    <ToolCard>
      <FieldLabel>User agent string</FieldLabel>
      <TextArea value={ua} onChange={setUa} rows={3} />

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <InputCopyable
          label="Browser"
          value={[info.browser.name, info.browser.version].filter(Boolean).join(" ") || "—"}
        />
        <InputCopyable
          label="Engine"
          value={[info.engine.name, info.engine.version].filter(Boolean).join(" ") || "—"}
        />
        <InputCopyable
          label="OS"
          value={[info.os.name, info.os.version].filter(Boolean).join(" ") || "—"}
        />
        <InputCopyable
          label="Device"
          value={[info.device.vendor, info.device.model, info.device.type].filter(Boolean).join(" ") || "Desktop"}
        />
        <InputCopyable label="CPU Architecture" value={info.cpu.architecture || "—"} />
      </div>
    </ToolCard>
  );
}

export function JsonDiffTool() {
  const [left, setLeft] = useState('{"name":"KovaTools","version":1,"tags":["fast"]}');
  const [right, setRight] = useState('{"name":"KovaTools","version":2,"tags":["fast","local"]}');
  const [onlyDiffs, setOnlyDiffs] = useState(false);

  const result = useMemo(() => {
    try {
      const a = JSON5.parse(left);
      const b = JSON5.parse(right);
      return { tree: diffJson(a, b, { onlyShowDifferences: onlyDiffs }), error: "" };
    } catch (e) {
      return { tree: null, error: e instanceof Error ? e.message : "Invalid JSON" };
    }
  }, [left, right, onlyDiffs]);

  return (
    <ToolCard>
      <div className="mb-4 flex justify-end">
        <ToggleSwitch
          label="Only show differences"
          checked={onlyDiffs}
          onChange={setOnlyDiffs}
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div>
          <FieldLabel>First JSON</FieldLabel>
          <TextArea value={left} onChange={setLeft} rows={7} />
        </div>
        <div>
          <FieldLabel>Second JSON</FieldLabel>
          <TextArea value={right} onChange={setRight} rows={7} />
        </div>
      </div>

      <div className="mt-4">
        <ErrorBanner message={result.error} />
      </div>

      {result.tree && (
        <div className="mt-4 rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4">
          <div className="mb-2 text-xs font-semibold text-[#141413]">
            Structural Diff Result
          </div>
          <pre className="max-h-80 overflow-auto font-mono text-xs text-[#141413]">
            {JSON.stringify(result.tree, null, 2)}
          </pre>
        </div>
      )}
    </ToolCard>
  );
}

export function SafelinkDecoderTool() {
  const [input, setInput] = useState(
    "https://eur01.safelinks.protection.outlook.com/?url=https%3A%2F%2Fkovatools.dev%2Ftools&data=05"
  );

  const decoded = useMemo(() => {
    try {
      return { url: decodeSafeLinksURL(input.trim()) ?? "", error: "" };
    } catch (e) {
      return { url: "", error: e instanceof Error ? e.message : "Invalid Outlook SafeLink URL" };
    }
  }, [input]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Outlook SafeLink URL</FieldLabel>
          <TextArea value={input} onChange={setInput} rows={3} />
        </div>
        <ErrorBanner message={decoded.error} />
        <InputCopyable label="Decoded Target URL" value={decoded.url} />
      </div>
    </ToolCard>
  );
}
