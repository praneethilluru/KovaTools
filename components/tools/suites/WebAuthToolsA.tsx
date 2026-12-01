"use client";

import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import _ from "lodash";
import { generateMeta } from "@it-tools/oggen";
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
  ToolCard,
} from "@/components/tools/ToolUI";
import { decodeJwt } from "@/lib/tool-services/jwt-parser/jwt-parser.service";
import {
  buildKeyUri,
  generateSecret,
  generateTOTP,
  getCounterFromTime,
  verifyTOTP,
} from "@/lib/tool-services/otp-code-generator-and-validator/otp.service";
import { codesByCategories } from "@/lib/tool-services/http-status-codes/http-status-codes.constants";
import {
  image as ogImage,
  ogSchemas,
  twitter as ogTwitter,
  website as ogWebsite,
} from "@/lib/tool-services/meta-tag-generator/og-schemas";
import type {
  OGSchemaType,
  OGSchemaTypeElementSelect,
} from "@/lib/tool-services/meta-tag-generator/OGSchemaType.type";

export function JwtParserTool() {
  const [rawJwt, setRawJwt] = useState(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlByYW5lZXRoIFJlZGR5IiwiaWF0IjoxNzE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
  );

  const decoded = useMemo(() => {
    try {
      return { data: decodeJwt({ jwt: rawJwt.trim() }), error: "" };
    } catch {
      return { data: { header: [], payload: [] }, error: "Invalid JWT token" };
    }
  }, [rawJwt]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>JWT to decode</FieldLabel>
          <TextArea value={rawJwt} onChange={setRawJwt} rows={4} placeholder="Paste JWT..." />
        </div>
        <ErrorBanner message={decoded.error} />

        {!decoded.error && (
          <div className="grid gap-4 lg:grid-cols-2">
            {(["header", "payload"] as const).map((section) => (
              <div
                key={section}
                className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5]"
              >
                <div className="border-b border-[#E5E5E0] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#141413]">
                  {section}
                </div>
                <div className="divide-y divide-[#E5E5E0]">
                  {decoded.data[section].map((row) => (
                    <div key={`${row.claim}-${row.value}`} className="px-4 py-2.5 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-semibold text-[#141413]">
                          {row.claim}
                        </span>
                        {row.claimDescription && (
                          <span className="text-[#666662]">({row.claimDescription})</span>
                        )}
                      </div>
                      <div className="mt-1 break-all font-mono text-[#141413]">
                        {row.value}
                        {row.friendlyValue && (
                          <span className="ml-2 font-sans text-[#666662]">
                            ({row.friendlyValue})
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ToolCard>
  );
}

export function UrlParserTool() {
  const [urlInput, setUrlInput] = useState(
    "https://kovatools.dev:8443/tools/jwt-parser?theme=paper&local=true#claims"
  );

  const parsed = useMemo(() => {
    try {
      const u = new URL(urlInput.trim());
      return {
        valid: true,
        error: "",
        props: [
          { label: "Protocol", value: u.protocol },
          { label: "Origin", value: u.origin },
          { label: "Hostname", value: u.hostname },
          { label: "Port", value: u.port || "(default)" },
          { label: "Pathname", value: u.pathname },
          { label: "Search", value: u.search },
          { label: "Hash", value: u.hash },
          { label: "Username", value: u.username },
          { label: "Password", value: u.password },
        ],
        params: Array.from(u.searchParams.entries()),
      };
    } catch {
      return { valid: false, error: "Invalid URL", props: [], params: [] as [string, string][] };
    }
  }, [urlInput]);

  return (
    <ToolCard>
      <FieldLabel>Your URL to parse</FieldLabel>
      <TextInput value={urlInput} onChange={setUrlInput} mono />
      <div className="mt-3">
        <ErrorBanner message={parsed.error} />
      </div>

      {parsed.valid && (
        <div className="mt-5 space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {parsed.props.map((p) => (
              <InputCopyable key={p.label} label={p.label} value={p.value} />
            ))}
          </div>
          {parsed.params.length > 0 && (
            <div className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4">
              <div className="mb-2 text-xs font-semibold text-[#141413]">
                Query Parameters ({parsed.params.length})
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {parsed.params.map(([k, v], i) => (
                  <InputCopyable key={`${k}-${i}`} label={k} value={v} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </ToolCard>
  );
}

export function UrlEncoderTool() {
  const [plain, setPlain] = useState("Hello KovaTools & Developers!");
  const [encodedIn, setEncodedIn] = useState("Hello%20KovaTools%20%26%20Developers!");

  const encoded = useMemo(() => {
    try {
      return encodeURIComponent(plain);
    } catch {
      return "";
    }
  }, [plain]);

  const decoded = useMemo(() => {
    try {
      return { value: decodeURIComponent(encodedIn), error: "" };
    } catch {
      return { value: "", error: "Malformed percent-encoded string" };
    }
  }, [encodedIn]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Encode">
        <div className="space-y-4">
          <TextArea value={plain} onChange={setPlain} rows={4} />
          <TextareaCopyable value={encoded} label="URL encoded" rows={4} />
        </div>
      </ToolCard>
      <ToolCard title="Decode">
        <div className="space-y-4">
          <TextArea value={encodedIn} onChange={setEncodedIn} rows={4} />
          <ErrorBanner message={decoded.error} />
          <TextareaCopyable value={decoded.value} label="Decoded string" rows={4} />
        </div>
      </ToolCard>
    </div>
  );
}

export function OtpGeneratorTool() {
  const [secret, setSecret] = useState(() => generateSecret());
  const [now, setNow] = useState(() => Date.now());
  const [validateToken, setValidateToken] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const totp = useMemo(() => {
    try {
      return generateTOTP({ key: secret, now });
    } catch {
      return "------";
    }
  }, [secret, now]);

  const keyUri = useMemo(
    () => buildKeyUri({ secret, app: "KovaTools", account: "praneethilluru" }),
    [secret]
  );

  useEffect(() => {
    QRCode.toDataURL(keyUri, { width: 180, margin: 1 })
      .then(setQrUrl)
      .catch(() => setQrUrl(""));
  }, [keyUri]);

  const remaining = 30 - (Math.floor(now / 1000) % 30);
  const counter = getCounterFromTime({ now, timeStep: 30 });
  const isValid = useMemo(() => {
    const candidate = validateToken.trim() || totp;
    try {
      return verifyTOTP({ key: secret, token: candidate, now });
    } catch {
      return false;
    }
  }, [secret, validateToken, totp, now]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="TOTP Secret & Live Token">
        <div className="space-y-4">
          <div>
            <FieldLabel>Base32 Secret</FieldLabel>
            <div className="flex gap-2">
              <TextInput value={secret} onChange={setSecret} mono />
              <button
                type="button"
                onClick={() => setSecret(generateSecret())}
                className="inline-flex h-10 shrink-0 items-center rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 text-[#141413] hover:bg-[#F1F1EE]"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4">
            <div>
              <div className="text-xs text-[#666662]">Current 6-digit TOTP</div>
              <div className="mt-1 font-mono text-3xl font-semibold tracking-widest text-[#141413]">
                {totp}
              </div>
              <div className="mt-1 text-xs text-[#666662]">
                Refreshes in {remaining}s · Counter #{counter}
              </div>
            </div>
            <CopyButton value={totp} />
          </div>

          <InputCopyable label="Provisioning Key URI" value={keyUri} />
        </div>
      </ToolCard>

      <ToolCard title="QR Code & Token Validator">
        <div className="space-y-4">
          {qrUrl && (
            <div className="flex justify-center rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4">
              <img src={qrUrl} alt="TOTP provisioning QR" className="h-40 w-40 rounded-lg" />
            </div>
          )}
          <div>
            <FieldLabel hint="Leave blank to test current token">Verify 6-digit token</FieldLabel>
            <TextInput value={validateToken} onChange={setValidateToken} mono placeholder={totp} />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#666662]">Validation status:</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                isValid ? "bg-[#E6F3E7] text-[#205525]" : "bg-[#FEE2E2] text-[#991B1B]"
              }`}
            >
              {isValid ? "Valid TOTP" : "Invalid"}
            </span>
          </div>
        </div>
      </ToolCard>
    </div>
  );
}

export function HttpStatusCodesTool() {
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();

  const filtered = useMemo(() => {
    return codesByCategories
      .map((cat) => ({
        ...cat,
        codes: cat.codes.filter(
          (c) =>
            !q ||
            String(c.code).includes(q) ||
            c.name.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.codes.length > 0);
  }, [q]);

  return (
    <ToolCard>
      <FieldLabel>Search HTTP status codes</FieldLabel>
      <TextInput
        value={search}
        onChange={setSearch}
        placeholder="Filter by code (e.g. 404, 429) or keyword (e.g. unauthorized)..."
      />

      <div className="mt-6 space-y-6">
        {filtered.map((group) => (
          <div key={group.category}>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#666662]">
              {group.category}
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {group.codes.map((item) => (
                <div
                  key={item.code}
                  className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#262522] px-2 py-0.5 font-mono text-xs font-semibold text-white">
                      {item.code}
                    </span>
                    <span className="text-sm font-medium text-[#141413]">
                      {item.name}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#666662]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ToolCard>
  );
}

export function BasicAuthGeneratorTool() {
  const [username, setUsername] = useState("kovatools_api");
  const [password, setPassword] = useState("secret_key_123");

  const header = useMemo(() => {
    try {
      return `Authorization: Basic ${btoa(`${username}:${password}`)}`;
    } catch {
      return "";
    }
  }, [username, password]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel>Username</FieldLabel>
          <TextInput value={username} onChange={setUsername} />
        </div>
        <div>
          <FieldLabel>Password</FieldLabel>
          <TextInput value={password} onChange={setPassword} />
        </div>
      </div>
      <div className="mt-5">
        <InputCopyable label="Authorization Header" value={header} />
      </div>
    </ToolCard>
  );
}

export function OgMetaGeneratorTool() {
  const [metadata, setMetadata] = useState<Record<string, unknown>>({
    type: "website",
    "twitter:card": "summary_large_image",
    title: "KovaTools — Fast Local Developer Suite",
    description: "86+ client-side utilities in one calm workspace.",
  });

  const sections = useMemo(() => {
    const secs: OGSchemaType[] = [ogWebsite, ogImage, ogTwitter];
    const typeVal = String(metadata.type || "website");
    const extra = ogSchemas[typeVal];
    if (extra) secs.push(extra);
    return secs;
  }, [metadata.type]);

  const metaTags = useMemo(() => {
    const twitterMeta = _.chain(metadata)
      .pickBy((_v, k) => k.startsWith("twitter:"))
      .mapKeys((_v, k) => k.replace(/^twitter:/, ""))
      .value();
    const otherMeta = _.pickBy(metadata, (_v, k) => !k.startsWith("twitter:"));
    try {
      return generateMeta(
        { ...otherMeta, twitter: twitterMeta } as Record<string, unknown>,
        { generateTwitterCompatibleMeta: true }
      );
    } catch {
      return "";
    }
  }, [metadata]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Metadata Fields">
        <div className="space-y-5">
          {sections.map((section) => (
            <div key={section.name} className="space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#666662]">
                {section.name}
              </div>
              {section.elements.map((el) => (
                <div key={el.key}>
                  {el.type === "select" ? (
                    <SelectField
                      label={el.label}
                      value={String(metadata[el.key] ?? "")}
                      onChange={(val) =>
                        setMetadata((prev) => ({ ...prev, [el.key]: val }))
                      }
                      options={(el as OGSchemaTypeElementSelect).options.flatMap<
                        string | { label: string; value: string }
                      >((o) => {
                        if (typeof o === "string") return [o];
                        if (o.children && o.children.length > 0) {
                          return o.children.map((c) => ({
                            label: `${o.label} — ${c.label}`,
                            value: String(c.value),
                          }));
                        }
                        return [{ label: o.label, value: String(o.value ?? o.label) }];
                      })}
                    />
                  ) : (
                    <div>
                      <FieldLabel>{el.label}</FieldLabel>
                      <TextInput
                        value={String(metadata[el.key] ?? "")}
                        onChange={(val) =>
                          setMetadata((prev) => ({ ...prev, [el.key]: val }))
                        }
                        placeholder={el.placeholder}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </ToolCard>

      <ToolCard title="Generated HTML Meta Tags">
        <TextareaCopyable value={metaTags} rows={16} downloadFilename="meta-tags.html" />
      </ToolCard>
    </div>
  );
}

export function HtmlEntitiesTool() {
  const [raw, setRaw] = useState('<title>KovaTools & "Local" Apps</title>');
  const [escapedIn, setEscapedIn] = useState("&lt;title&gt;KovaTools &amp; &quot;Local&quot;&lt;/title&gt;");

  const escaped = useMemo(
    () =>
      raw
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;"),
    [raw]
  );

  const unescaped = useMemo(
    () =>
      escapedIn
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&#039;/g, "'")
        .replace(/&amp;/g, "&"),
    [escapedIn]
  );

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Escape HTML entities">
        <div className="space-y-4">
          <TextArea value={raw} onChange={setRaw} rows={4} />
          <TextareaCopyable value={escaped} label="Escaped string" rows={4} />
        </div>
      </ToolCard>
      <ToolCard title="Unescape HTML entities">
        <div className="space-y-4">
          <TextArea value={escapedIn} onChange={setEscapedIn} rows={4} />
          <TextareaCopyable value={unescaped} label="Unescaped string" rows={4} />
        </div>
      </ToolCard>
    </div>
  );
}
