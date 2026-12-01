"use client";

import React, { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export function ToolCard({
  title,
  description,
  children,
  className = "",
  rightAction,
}: {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  rightAction?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-[20px] border border-[#E5E5E0] bg-white p-5 shadow-[0_6px_24px_-16px_rgba(20,20,19,0.08)] sm:p-6 ${className}`}
    >
      {(title || rightAction) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-[#F1F1EE] pb-3">
          <div>
            {title && (
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#141413]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-0.5 text-xs text-[#666662]">{description}</p>
            )}
          </div>
          {rightAction}
        </div>
      )}
      {children}
    </div>
  );
}

export function CopyButton({
  value,
  label = "Copy",
  className = "",
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!value}
      className={`inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-3 text-xs font-medium text-[#141413] transition-colors hover:bg-[#F1F1EE] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#40AA4A]" />
          <span className="text-[#205525]">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-[#666662]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function FieldLabel({
  children,
  hint,
}: {
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-2">
      <label className="text-xs font-medium text-[#666662]">{children}</label>
      {hint && <span className="text-[11px] text-[#666662]/80">{hint}</span>}
    </div>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
  mono = false,
  className = "",
  readOnly = false,
}: {
  value: string | number;
  onChange?: (val: string) => void;
  placeholder?: string;
  type?: string;
  mono?: boolean;
  className?: string;
  readOnly?: boolean;
}) {
  return (
    <input
      type={type}
      value={value}
      readOnly={readOnly}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      spellCheck={false}
      className={`w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#666662]/60 focus:border-[#141413]/40 focus:bg-white focus:outline-none ${
        mono ? "font-mono text-xs" : ""
      } ${className}`}
    />
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 5,
  mono = true,
  readOnly = false,
  className = "",
}: {
  value: string;
  onChange?: (val: string) => void;
  placeholder?: string;
  rows?: number;
  mono?: boolean;
  readOnly?: boolean;
  className?: string;
}) {
  return (
    <textarea
      value={value}
      readOnly={readOnly}
      onChange={(e) => onChange?.(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      spellCheck={false}
      className={`w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5 text-[#141413] placeholder:text-[#666662]/60 focus:border-[#141413]/40 focus:bg-white focus:outline-none ${
        mono ? "font-mono text-xs leading-relaxed" : "text-sm leading-relaxed"
      } ${className}`}
    />
  );
}

export function TextareaCopyable({
  value,
  label,
  rows = 6,
  downloadFilename,
  placeholder = "Output will appear here...",
}: {
  value: string;
  label?: string;
  rows?: number;
  downloadFilename?: string;
  placeholder?: string;
}) {
  const handleDownload = () => {
    if (!value || !downloadFilename) return;
    const blob = new Blob([value], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = downloadFilename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#666662]">
          {label ?? "Output"}
        </span>
        <div className="flex items-center gap-1.5">
          {downloadFilename && value && (
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-3 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
            >
              <Download className="h-3.5 w-3.5 text-[#666662]" />
              Download
            </button>
          )}
          <CopyButton value={value} />
        </div>
      </div>
      <textarea
        value={value}
        readOnly
        rows={rows}
        placeholder={placeholder}
        spellCheck={false}
        className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5 font-mono text-xs leading-relaxed text-[#141413] focus:outline-none"
      />
    </div>
  );
}

export function InputCopyable({
  value,
  label,
  mono = true,
}: {
  value: string;
  label?: string;
  mono?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-xs font-medium text-[#666662]">{label}</span>}
      <div className="flex items-center gap-2 rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2">
        <span
          className={`min-w-0 flex-1 break-all text-[#141413] ${
            mono ? "font-mono text-xs" : "text-sm"
          }`}
        >
          {value || "—"}
        </span>
        <CopyButton value={value} />
      </div>
    </div>
  );
}

export function SelectField<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label?: string;
  value: T;
  onChange: (val: T) => void;
  options: Array<{ label: string; value: T } | T>;
}) {
  return (
    <div>
      {label && <FieldLabel>{label}</FieldLabel>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 py-2.5 text-sm text-[#141413] focus:border-[#141413]/40 focus:bg-white focus:outline-none"
      >
        {options.map((opt) => {
          const item =
            typeof opt === "string" ? { label: opt, value: opt } : opt;
          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export function ToggleSwitch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3.5 py-2.5 text-left text-xs font-medium text-[#141413] transition-colors hover:bg-[#F1F1EE]"
    >
      <span>{label}</span>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors ${
          checked ? "bg-[#262522]" : "bg-[#D4D4CE]"
        }`}
      >
        <span
          className={`inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-4.5" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}

export function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]">
      {message}
    </div>
  );
}
