"use client";

import React, { useMemo, useState } from "react";
import {
  camelCase,
  capitalCase,
  constantCase,
  dotCase,
  headerCase,
  noCase,
  paramCase,
  pascalCase,
  pathCase,
  sentenceCase,
  snakeCase,
} from "change-case";
import { colord, extend } from "colord";
import cmykPlugin from "colord/plugins/cmyk";
import hwbPlugin from "colord/plugins/hwb";
import lchPlugin from "colord/plugins/lch";
import namesPlugin from "colord/plugins/names";
import { Base64 } from "js-base64";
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
import {
  dateToExcelFormat,
  excelFormatToDate,
  isISO8601DateTimeString,
  isISO9075DateString,
  isMongoObjectId,
  isRFC3339DateString,
  isRFC7231DateString,
  isTimestamp,
  isUTCDateString,
  isUnixTimestamp,
} from "@/lib/tool-services/date-time-converter/date-time-converter.models";
import { convertBase } from "@/lib/tool-services/integer-base-converter/integer-base-converter.model";
import {
  arabicToRoman,
  romanToArabic,
} from "@/lib/tool-services/roman-numeral-converter/roman-numeral-converter.service";
import { textToNatoAlphabet } from "@/lib/tool-services/text-to-nato-alphabet/text-to-nato-alphabet.service";
import {
  convertAsciiBinaryToText,
  convertTextToAsciiBinary,
} from "@/lib/tool-services/text-to-binary/text-to-binary.models";
import {
  convertTextToUnicode,
  convertUnicodeToText,
} from "@/lib/tool-services/text-to-unicode/text-to-unicode.service";

extend([cmykPlugin, hwbPlugin, lchPlugin, namesPlugin]);

export function DateConverterTool() {
  const [input, setInput] = useState(() => new Date().toISOString());
  const [formatType, setFormatType] = useState("iso8601");

  const parsedDate = useMemo(() => {
    const raw = input.trim();
    if (!raw) return null;
    if (formatType === "unix" || isUnixTimestamp(raw)) {
      return new Date(Number(raw) * 1000);
    }
    if (formatType === "timestamp" || isTimestamp(raw)) {
      return new Date(Number(raw));
    }
    if (formatType === "excel") {
      return excelFormatToDate(raw);
    }
    if (formatType === "mongo" || isMongoObjectId(raw)) {
      return new Date(parseInt(raw.substring(0, 8), 16) * 1000);
    }
    if (
      isISO8601DateTimeString(raw) ||
      isISO9075DateString(raw) ||
      isRFC3339DateString(raw) ||
      isRFC7231DateString(raw) ||
      isUTCDateString(raw)
    ) {
      return new Date(raw);
    }
    const fallback = new Date(raw);
    return Number.isNaN(fallback.getTime()) ? null : fallback;
  }, [input, formatType]);

  const formats = useMemo(() => {
    if (!parsedDate || Number.isNaN(parsedDate.getTime())) return [];
    return [
      { label: "JS locale date string", value: parsedDate.toString() },
      { label: "ISO 8601", value: parsedDate.toISOString() },
      { label: "ISO 9075", value: parsedDate.toISOString().replace("T", " ").slice(0, 19) },
      { label: "RFC 7231 (UTC)", value: parsedDate.toUTCString() },
      { label: "Unix timestamp (seconds)", value: String(Math.floor(parsedDate.getTime() / 1000)) },
      { label: "Timestamp (milliseconds)", value: String(parsedDate.getTime()) },
      { label: "Excel date/time", value: dateToExcelFormat(parsedDate) },
      { label: "LDAP / FILETIME", value: String((parsedDate.getTime() + 11644473600000) * 10000) },
    ];
  }, [parsedDate]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-[1fr_220px]">
        <div>
          <FieldLabel>Date or timestamp string</FieldLabel>
          <TextInput value={input} onChange={setInput} mono placeholder="Put your date string..." />
        </div>
        <SelectField
          label="Hint format"
          value={formatType}
          onChange={setFormatType}
          options={[
            { label: "Auto / ISO 8601", value: "iso8601" },
            { label: "Unix (seconds)", value: "unix" },
            { label: "Timestamp (ms)", value: "timestamp" },
            { label: "Excel serial", value: "excel" },
            { label: "Mongo ObjectId", value: "mongo" },
          ]}
        />
      </div>

      {!parsedDate && input.trim() && (
        <div className="mt-4">
          <ErrorBanner message="Could not parse date input." />
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {formats.map((f) => (
          <InputCopyable key={f.label} label={f.label} value={f.value} />
        ))}
      </div>
    </ToolCard>
  );
}

export function BaseConverterTool() {
  const [input, setInput] = useState("42");
  const [fromBase, setFromBase] = useState(10);
  const [customBase, setCustomBase] = useState(42);

  const safeConvert = (toBase: number) => {
    try {
      return convertBase({ value: input.trim(), fromBase, toBase });
    } catch {
      return "Invalid input for base " + fromBase;
    }
  };

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel>Input number</FieldLabel>
          <TextInput value={input} onChange={setInput} mono />
        </div>
        <div>
          <FieldLabel>Input base (2–64)</FieldLabel>
          <TextInput
            type="number"
            value={fromBase}
            onChange={(v) => setFromBase(Math.max(2, Math.min(64, Number(v) || 10)))}
          />
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-[#F1F1EE] pt-4">
        <InputCopyable label="Binary (base 2)" value={safeConvert(2)} />
        <InputCopyable label="Octal (base 8)" value={safeConvert(8)} />
        <InputCopyable label="Decimal (base 10)" value={safeConvert(10)} />
        <InputCopyable label="Hexadecimal (base 16)" value={safeConvert(16)} />
        <InputCopyable label="Base64 (base 64)" value={safeConvert(64)} />
        <div className="grid items-end gap-3 sm:grid-cols-[160px_1fr]">
          <div>
            <FieldLabel>Custom base (2–64)</FieldLabel>
            <TextInput
              type="number"
              value={customBase}
              onChange={(v) => setCustomBase(Math.max(2, Math.min(64, Number(v) || 10)))}
            />
          </div>
          <InputCopyable label={`Base ${customBase}`} value={safeConvert(customBase)} />
        </div>
      </div>
    </ToolCard>
  );
}

export function RomanNumeralConverterTool() {
  const [arabic, setArabic] = useState("42");
  const [roman, setRoman] = useState("XLII");

  const toRoman = useMemo(() => arabicToRoman(Number(arabic)), [arabic]);
  const toArabic = useMemo(() => romanToArabic(roman.toUpperCase()), [roman]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Arabic to Roman">
        <div className="space-y-4">
          <div>
            <FieldLabel>Arabic number (1–3999)</FieldLabel>
            <TextInput type="number" value={arabic} onChange={setArabic} />
          </div>
          <InputCopyable label="Roman numeral" value={String(toRoman || "")} />
        </div>
      </ToolCard>

      <ToolCard title="Roman to Arabic">
        <div className="space-y-4">
          <div>
            <FieldLabel>Roman numeral</FieldLabel>
            <TextInput value={roman} onChange={setRoman} mono />
          </div>
          <InputCopyable label="Arabic number" value={String(toArabic || "")} />
        </div>
      </ToolCard>
    </div>
  );
}

export function Base64StringConverterTool() {
  const [plain, setPlain] = useState("KovaTools — fast and local");
  const [urlSafeEncode, setUrlSafeEncode] = useState(false);

  const [b64Input, setB64Input] = useState("S292YVRvb2xz");
  const [urlSafeDecode, setUrlSafeDecode] = useState(false);

  const encoded = useMemo(() => {
    try {
      return Base64.encode(plain, urlSafeEncode);
    } catch {
      return "";
    }
  }, [plain, urlSafeEncode]);

  const decoded = useMemo(() => {
    try {
      const normalized = urlSafeDecode
        ? b64Input.replace(/-/g, "+").replace(/_/g, "/")
        : b64Input;
      return { value: Base64.decode(normalized), error: "" };
    } catch {
      return { value: "", error: "Invalid Base64 string" };
    }
  }, [b64Input, urlSafeDecode]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="String to Base64">
        <div className="space-y-4">
          <ToggleSwitch label="Encode URL safe" checked={urlSafeEncode} onChange={setUrlSafeEncode} />
          <div>
            <FieldLabel>String to encode</FieldLabel>
            <TextArea value={plain} onChange={setPlain} rows={4} />
          </div>
          <TextareaCopyable value={encoded} label="Base64 of string" rows={4} />
        </div>
      </ToolCard>

      <ToolCard title="Base64 to String">
        <div className="space-y-4">
          <ToggleSwitch label="Decode URL safe" checked={urlSafeDecode} onChange={setUrlSafeDecode} />
          <div>
            <FieldLabel>Base64 string to decode</FieldLabel>
            <TextArea value={b64Input} onChange={setB64Input} rows={4} />
          </div>
          <ErrorBanner message={decoded.error} />
          <TextareaCopyable value={decoded.value} label="Decoded string" rows={4} />
        </div>
      </ToolCard>
    </div>
  );
}

export function Base64FileConverterTool() {
  const [fileBase64, setFileBase64] = useState("");
  const [fileName, setFileName] = useState("");
  const [previewInput, setPreviewInput] = useState("");

  const handleFile = (file?: File) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      setFileBase64(result);
      setPreviewInput(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="File to Base64">
        <div className="space-y-4">
          <div className="rounded-2xl border border-dashed border-[#E5E5E0] bg-[#F7F7F5] p-6 text-center">
            <input
              type="file"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="text-xs text-[#666662] file:mr-3 file:rounded-full file:border-0 file:bg-[#262522] file:px-4 file:py-2 file:text-xs file:font-medium file:text-white"
            />
            {fileName && <p className="mt-2 text-xs text-[#666662]">Loaded: {fileName}</p>}
          </div>
          <TextareaCopyable value={fileBase64} label="Base64 Data URL" rows={6} />
        </div>
      </ToolCard>

      <ToolCard title="Base64 to Image Preview">
        <div className="space-y-4">
          <div>
            <FieldLabel>Base64 image data URI</FieldLabel>
            <TextArea
              value={previewInput}
              onChange={setPreviewInput}
              rows={4}
              placeholder="data:image/png;base64,..."
            />
          </div>
          {previewInput.startsWith("data:image/") && (
            <div className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-4 text-center">
              <img
                src={previewInput}
                alt="Base64 preview"
                className="mx-auto max-h-48 rounded-lg object-contain"
              />
            </div>
          )}
        </div>
      </ToolCard>
    </div>
  );
}

export function ColorConverterTool() {
  const [colorInput, setColorInput] = useState("#1ea54c");

  const parsed = useMemo(() => colord(colorInput), [colorInput]);
  const valid = parsed.isValid();

  return (
    <ToolCard>
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="color"
          value={valid ? parsed.toHex() : "#1ea54c"}
          onChange={(e) => setColorInput(e.target.value)}
          className="h-12 w-16 cursor-pointer rounded-xl border border-[#E5E5E0] bg-white p-1"
        />
        <div className="min-w-[240px] flex-1">
          <FieldLabel>Any CSS color (HEX, RGB, HSL, name)</FieldLabel>
          <TextInput value={colorInput} onChange={setColorInput} mono />
        </div>
      </div>

      {valid ? (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <InputCopyable label="HEX" value={parsed.toHex().toUpperCase()} />
          <InputCopyable label="RGB" value={parsed.toRgbString()} />
          <InputCopyable label="HSL" value={parsed.toHslString()} />
          <InputCopyable label="HWB" value={parsed.toHwbString()} />
          <InputCopyable label="LCH" value={parsed.toLchString()} />
          <InputCopyable label="CMYK" value={parsed.toCmykString()} />
          <InputCopyable label="CSS Name" value={parsed.toName({ closest: true }) ?? "—"} />
        </div>
      ) : (
        <div className="mt-4">
          <ErrorBanner message="Invalid color value" />
        </div>
      )}
    </ToolCard>
  );
}

export function CaseConverterTool() {
  const [input, setInput] = useState("lorem ipsum dolor sit amet");

  const formats = useMemo(
    () => [
      { label: "Lowercase", value: input.toLowerCase() },
      { label: "Uppercase", value: input.toUpperCase() },
      { label: "Camelcase", value: camelCase(input) },
      { label: "Capitalcase", value: capitalCase(input) },
      { label: "Constantcase", value: constantCase(input) },
      { label: "Dotcase", value: dotCase(input) },
      { label: "Headercase", value: headerCase(input) },
      { label: "Nocase", value: noCase(input) },
      { label: "Paramcase (kebab-case)", value: paramCase(input) },
      { label: "Pascalcase", value: pascalCase(input) },
      { label: "Pathcase", value: pathCase(input) },
      { label: "Sentencecase", value: sentenceCase(input) },
      { label: "Snakecase", value: snakeCase(input) },
    ],
    [input]
  );

  return (
    <ToolCard>
      <FieldLabel>Your string</FieldLabel>
      <TextInput value={input} onChange={setInput} placeholder="Enter text to convert..." />
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {formats.map((f) => (
          <InputCopyable key={f.label} label={f.label} value={f.value} />
        ))}
      </div>
    </ToolCard>
  );
}

export function TextToNatoAlphabetTool() {
  const [input, setInput] = useState("KovaTools");
  const nato = useMemo(() => textToNatoAlphabet({ text: input }), [input]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Your text to convert to NATO phonetic alphabet</FieldLabel>
          <TextInput value={input} onChange={setInput} />
        </div>
        <TextareaCopyable value={nato} label="NATO phonetic string" rows={4} />
      </div>
    </ToolCard>
  );
}

export function TextToBinaryTool() {
  const [text, setText] = useState("KovaTools");
  const [binaryIn, setBinaryIn] = useState("01001011 01101111 01110110 01100001");

  const binOut = useMemo(() => convertTextToAsciiBinary(text), [text]);
  const textOut = useMemo(() => {
    try {
      return { value: convertAsciiBinaryToText(binaryIn), error: "" };
    } catch {
      return { value: "", error: "Invalid binary (must be space-separated 8-bit octets)" };
    }
  }, [binaryIn]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Text to ASCII binary">
        <div className="space-y-4">
          <TextArea value={text} onChange={setText} rows={4} />
          <TextareaCopyable value={binOut} label="Binary output" rows={4} />
        </div>
      </ToolCard>
      <ToolCard title="ASCII binary to text">
        <div className="space-y-4">
          <TextArea value={binaryIn} onChange={setBinaryIn} rows={4} />
          <ErrorBanner message={textOut.error} />
          <TextareaCopyable value={textOut.value} label="Decoded text" rows={4} />
        </div>
      </ToolCard>
    </div>
  );
}

export function TextToUnicodeTool() {
  const [text, setText] = useState("KovaTools ⚡");
  const [unicodeIn, setUnicodeIn] = useState("&#75;&#111;&#118;&#97;");

  const unicodeOut = useMemo(() => convertTextToUnicode(text), [text]);
  const textOut = useMemo(() => convertUnicodeToText(unicodeIn), [unicodeIn]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Text to Unicode">
        <div className="space-y-4">
          <TextArea value={text} onChange={setText} rows={4} />
          <TextareaCopyable value={unicodeOut} label="Unicode HTML entities" rows={4} />
        </div>
      </ToolCard>
      <ToolCard title="Unicode to Text">
        <div className="space-y-4">
          <TextArea value={unicodeIn} onChange={setUnicodeIn} rows={4} />
          <TextareaCopyable value={textOut} label="Decoded text" rows={4} />
        </div>
      </ToolCard>
    </div>
  );
}
