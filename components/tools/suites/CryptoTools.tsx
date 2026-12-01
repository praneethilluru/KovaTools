"use client";

import React, { useMemo, useState } from "react";
import CryptoJS from "crypto-js";
import bcrypt from "bcryptjs";
import { v1 as uuidv1, v3 as uuidv3, v4 as uuidv4, v5 as uuidv5, NIL as NIL_UUID } from "uuid";
import { ulid } from "ulid";
import {
  chineseSimplifiedWordList,
  chineseTraditionalWordList,
  czechWordList,
  englishWordList,
  entropyToMnemonic,
  frenchWordList,
  generateEntropy,
  italianWordList,
  japaneseWordList,
  koreanWordList,
  mnemonicToEntropy,
  portugueseWordList,
  spanishWordList,
} from "@it-tools/bip39";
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
import { createToken } from "@/lib/tool-services/token-generator/token-generator.service";
import { convertHexToBin } from "@/lib/tool-services/hash-text/hash-text.service";
import { getPasswordCrackTimeEstimation } from "@/lib/tool-services/password-strength-analyser/password-strength-analyser.service";
import { generateKeyPair } from "@/lib/tool-services/rsa-key-pair-generator/rsa-key-pair-generator.service";
import forge from "node-forge";

export function TokenGeneratorTool() {
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [length, setLength] = useState(64);
  const [seed, setSeed] = useState(0);

  const token = useMemo(() => {
    void seed;
    return createToken({
      withUppercase: uppercase,
      withLowercase: lowercase,
      withNumbers: numbers,
      withSymbols: symbols,
      length,
    });
  }, [uppercase, lowercase, numbers, symbols, length, seed]);

  return (
    <ToolCard>
      <div className="grid gap-3 sm:grid-cols-2">
        <ToggleSwitch label="Uppercase (ABC...)" checked={uppercase} onChange={setUppercase} />
        <ToggleSwitch label="Lowercase (abc...)" checked={lowercase} onChange={setLowercase} />
        <ToggleSwitch label="Numbers (123...)" checked={numbers} onChange={setNumbers} />
        <ToggleSwitch label="Symbols (!-;...)" checked={symbols} onChange={setSymbols} />
      </div>

      <div className="mt-5">
        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-[#666662]">
          <span>Length</span>
          <span className="font-mono text-[#141413]">{length} chars</span>
        </div>
        <input
          type="range"
          min={1}
          max={512}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-[#262522]"
        />
      </div>

      <div className="mt-5">
        <TextareaCopyable value={token} label="Generated token" rows={4} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSeed((s) => s + 1)}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh token
        </button>
      </div>
    </ToolCard>
  );
}

type HashEncoding = "Hex" | "Bin" | "Base64" | "Base64url";

function formatDigest(wordArray: CryptoJS.lib.WordArray, enc: HashEncoding): string {
  if (enc === "Bin") return convertHexToBin(wordArray.toString(CryptoJS.enc.Hex));
  if (enc === "Hex") return wordArray.toString(CryptoJS.enc.Hex);
  if (enc === "Base64") return wordArray.toString(CryptoJS.enc.Base64);
  return wordArray.toString(CryptoJS.enc.Base64url);
}

export function HashTextTool() {
  const [text, setText] = useState("KovaTools");
  const [encoding, setEncoding] = useState<HashEncoding>("Hex");

  const digests = useMemo(() => {
    const algos = [
      { name: "MD5", fn: CryptoJS.MD5 },
      { name: "SHA1", fn: CryptoJS.SHA1 },
      { name: "SHA256", fn: CryptoJS.SHA256 },
      { name: "SHA224", fn: CryptoJS.SHA224 },
      { name: "SHA512", fn: CryptoJS.SHA512 },
      { name: "SHA384", fn: CryptoJS.SHA384 },
      { name: "SHA3", fn: CryptoJS.SHA3 },
      { name: "RIPEMD160", fn: CryptoJS.RIPEMD160 },
    ];
    return algos.map(({ name, fn }) => ({
      name,
      value: text ? formatDigest(fn(text), encoding) : "",
    }));
  }, [text, encoding]);

  return (
    <ToolCard>
      <div className="grid gap-4">
        <div>
          <FieldLabel>Your text to hash</FieldLabel>
          <TextArea value={text} onChange={setText} rows={4} placeholder="Enter text to digest..." />
        </div>
        <SelectField
          label="Digest encoding"
          value={encoding}
          onChange={setEncoding}
          options={[
            { label: "Hexadecimal (base 16)", value: "Hex" },
            { label: "Binary (base 2)", value: "Bin" },
            { label: "Base64 (base 64)", value: "Base64" },
            { label: "Base64url (URL safe)", value: "Base64url" },
          ]}
        />
        <div className="space-y-3 border-t border-[#F1F1EE] pt-4">
          {digests.map((d) => (
            <InputCopyable key={d.name} label={d.name} value={d.value} />
          ))}
        </div>
      </div>
    </ToolCard>
  );
}

export function BcryptTool() {
  const [input, setInput] = useState("kova-secret-pass");
  const [saltRounds, setSaltRounds] = useState(10);
  const [compareStr, setCompareStr] = useState("kova-secret-pass");
  const [compareHash, setCompareHash] = useState("");

  const hashed = useMemo(() => {
    if (!input) return "";
    return bcrypt.hashSync(input, saltRounds);
  }, [input, saltRounds]);

  const isMatch = useMemo(() => {
    const targetHash = compareHash || hashed;
    if (!compareStr || !targetHash) return false;
    try {
      return bcrypt.compareSync(compareStr, targetHash);
    } catch {
      return false;
    }
  }, [compareStr, compareHash, hashed]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Hash">
        <div className="space-y-4">
          <div>
            <FieldLabel>Your string</FieldLabel>
            <TextInput value={input} onChange={setInput} placeholder="String to bcrypt..." />
          </div>
          <div>
            <FieldLabel hint={`${saltRounds} rounds`}>Salt count</FieldLabel>
            <input
              type="range"
              min={4}
              max={14}
              value={saltRounds}
              onChange={(e) => setSaltRounds(Number(e.target.value))}
              className="w-full accent-[#262522]"
            />
          </div>
          <InputCopyable label="Bcrypt hash" value={hashed} />
        </div>
      </ToolCard>

      <ToolCard title="Compare string with hash">
        <div className="space-y-4">
          <div>
            <FieldLabel>Your string</FieldLabel>
            <TextInput value={compareStr} onChange={setCompareStr} />
          </div>
          <div>
            <FieldLabel hint="Leave blank to compare against generated hash">Your hash</FieldLabel>
            <TextInput
              value={compareHash}
              onChange={setCompareHash}
              mono
              placeholder={hashed || "$2a$10$..."}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#666662]">Do they match?</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                isMatch ? "bg-[#E6F3E7] text-[#205525]" : "bg-[#FEE2E2] text-[#991B1B]"
              }`}
            >
              {isMatch ? "Yes — Match" : "No"}
            </span>
          </div>
        </div>
      </ToolCard>
    </div>
  );
}

type UuidVersion = "NIL" | "v1" | "v3" | "v4" | "v5";
const UUID_NAMESPACES: Record<string, string> = {
  DNS: "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
  URL: "6ba7b811-9dad-11d1-80b4-00c04fd430c8",
  OID: "6ba7b812-9dad-11d1-80b4-00c04fd430c8",
  X500: "6ba7b814-9dad-11d1-80b4-00c04fd430c8",
};

export function UuidGeneratorTool() {
  const [version, setVersion] = useState<UuidVersion>("v4");
  const [count, setCount] = useState(5);
  const [namespace, setNamespace] = useState(UUID_NAMESPACES.DNS);
  const [nameInput, setNameInput] = useState("kovatools.dev");
  const [seed, setSeed] = useState(0);

  const uuids = useMemo(() => {
    void seed;
    const n = Math.max(1, Math.min(100, count));
    return Array.from({ length: n }, () => {
      try {
        if (version === "NIL") return NIL_UUID;
        if (version === "v1") return uuidv1();
        if (version === "v3") return uuidv3(nameInput, namespace);
        if (version === "v5") return uuidv5(nameInput, namespace);
        return uuidv4();
      } catch {
        return "Invalid namespace UUID";
      }
    }).join("\n");
  }, [version, count, namespace, nameInput, seed]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField
          label="UUID Version"
          value={version}
          onChange={setVersion}
          options={["v4", "v1", "v3", "v5", "NIL"]}
        />
        <div>
          <FieldLabel>Quantity (1–100)</FieldLabel>
          <TextInput
            type="number"
            value={count}
            onChange={(v) => setCount(Math.max(1, Math.min(100, Number(v) || 1)))}
          />
        </div>
      </div>

      {(version === "v3" || version === "v5") && (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel>Namespace UUID</FieldLabel>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {Object.entries(UUID_NAMESPACES).map(([k, val]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setNamespace(val)}
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    namespace === val ? "bg-[#262522] text-white" : "bg-[#F1F1EE] text-[#666662]"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
            <TextInput value={namespace} onChange={setNamespace} mono />
          </div>
          <div>
            <FieldLabel>Name</FieldLabel>
            <TextInput value={nameInput} onChange={setNameInput} />
          </div>
        </div>
      )}

      <div className="mt-5">
        <TextareaCopyable value={uuids} label="Generated UUIDs" rows={6} />
      </div>

      <button
        type="button"
        onClick={() => setSeed((s) => s + 1)}
        className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Refresh
      </button>
    </ToolCard>
  );
}

export function UlidGeneratorTool() {
  const [quantity, setQuantity] = useState(5);
  const [format, setFormat] = useState<"raw" | "json">("raw");
  const [seed, setSeed] = useState(0);

  const output = useMemo(() => {
    void seed;
    const list = Array.from({ length: Math.max(1, Math.min(100, quantity)) }, () => ulid());
    return format === "json" ? JSON.stringify(list, null, 2) : list.join("\n");
  }, [quantity, format, seed]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel>Quantity</FieldLabel>
          <TextInput
            type="number"
            value={quantity}
            onChange={(v) => setQuantity(Math.max(1, Math.min(100, Number(v) || 1)))}
          />
        </div>
        <SelectField
          label="Format"
          value={format}
          onChange={setFormat}
          options={[
            { label: "Raw lines", value: "raw" },
            { label: "JSON array", value: "json" },
          ]}
        />
      </div>
      <div className="mt-5">
        <TextareaCopyable value={output} label="ULIDs" rows={7} />
      </div>
      <button
        type="button"
        onClick={() => setSeed((s) => s + 1)}
        className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Refresh
      </button>
    </ToolCard>
  );
}

type CipherAlgo = "AES" | "TripleDES" | "Rabbit" | "RC4";

export function EncryptionTool() {
  const [plain, setPlain] = useState("KovaTools local secret message");
  const [encSecret, setEncSecret] = useState("my-secret-key");
  const [encAlgo, setEncAlgo] = useState<CipherAlgo>("AES");

  const [cipherIn, setCipherIn] = useState("");
  const [decSecret, setDecSecret] = useState("my-secret-key");
  const [decAlgo, setDecAlgo] = useState<CipherAlgo>("AES");

  const encrypted = useMemo(() => {
    if (!plain) return "";
    return CryptoJS[encAlgo].encrypt(plain, encSecret).toString();
  }, [plain, encSecret, encAlgo]);

  const decrypted = useMemo(() => {
    const src = cipherIn || encrypted;
    if (!src) return { text: "", error: "" };
    try {
      const text = CryptoJS[decAlgo].decrypt(src, decSecret).toString(CryptoJS.enc.Utf8);
      if (!text) return { text: "", error: "Unable to decrypt with current key/algorithm" };
      return { text, error: "" };
    } catch {
      return { text: "", error: "Unable to decrypt ciphertext" };
    }
  }, [cipherIn, encrypted, decSecret, decAlgo]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="Encrypt">
        <div className="space-y-4">
          <div>
            <FieldLabel>Clear text</FieldLabel>
            <TextArea value={plain} onChange={setPlain} rows={4} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel>Secret key</FieldLabel>
              <TextInput value={encSecret} onChange={setEncSecret} />
            </div>
            <SelectField
              label="Algorithm"
              value={encAlgo}
              onChange={setEncAlgo}
              options={["AES", "TripleDES", "Rabbit", "RC4"]}
            />
          </div>
          <TextareaCopyable value={encrypted} label="Encrypted text" rows={4} />
        </div>
      </ToolCard>

      <ToolCard title="Decrypt">
        <div className="space-y-4">
          <div>
            <FieldLabel hint="Leave blank to test encrypted output">Ciphertext</FieldLabel>
            <TextArea value={cipherIn} onChange={setCipherIn} rows={4} placeholder={encrypted} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <FieldLabel>Secret key</FieldLabel>
              <TextInput value={decSecret} onChange={setDecSecret} />
            </div>
            <SelectField
              label="Algorithm"
              value={decAlgo}
              onChange={setDecAlgo}
              options={["AES", "TripleDES", "Rabbit", "RC4"]}
            />
          </div>
          <ErrorBanner message={decrypted.error} />
          <TextareaCopyable value={decrypted.text} label="Decrypted text" rows={4} />
        </div>
      </ToolCard>
    </div>
  );
}

const BIP39_LANGS = {
  English: englishWordList,
  "Chinese simplified": chineseSimplifiedWordList,
  "Chinese traditional": chineseTraditionalWordList,
  Czech: czechWordList,
  French: frenchWordList,
  Italian: italianWordList,
  Japanese: japaneseWordList,
  Korean: koreanWordList,
  Portuguese: portugueseWordList,
  Spanish: spanishWordList,
} as const;

export function Bip39GeneratorTool() {
  const [lang, setLang] = useState<keyof typeof BIP39_LANGS>("English");
  const [entropy, setEntropy] = useState(() => generateEntropy());

  const mnemonic = useMemo(() => {
    try {
      return entropyToMnemonic(entropy, BIP39_LANGS[lang]);
    } catch {
      return "";
    }
  }, [entropy, lang]);

  const handleMnemonicEdit = (val: string) => {
    try {
      const nextEntropy = mnemonicToEntropy(val, BIP39_LANGS[lang]);
      if (nextEntropy) setEntropy(nextEntropy);
    } catch {
      // keep typing until valid
    }
  };

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-3">
        <SelectField
          label="Language"
          value={lang}
          onChange={setLang}
          options={Object.keys(BIP39_LANGS) as Array<keyof typeof BIP39_LANGS>}
        />
        <div className="sm:col-span-2">
          <FieldLabel hint="Hexadecimal (16–32 chars)">Entropy (seed)</FieldLabel>
          <div className="flex gap-2">
            <TextInput value={entropy} onChange={setEntropy} mono />
            <button
              type="button"
              onClick={() => setEntropy(generateEntropy())}
              className="inline-flex h-10 shrink-0 items-center gap-1 rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] px-3 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
            <CopyButton value={entropy} className="h-10" />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <FieldLabel>Passphrase (mnemonic)</FieldLabel>
        <TextArea
          value={mnemonic}
          onChange={handleMnemonicEdit}
          rows={3}
          placeholder="12-word mnemonic phrase..."
        />
        <div className="mt-2 flex justify-end">
          <CopyButton value={mnemonic} label="Copy mnemonic" />
        </div>
      </div>
    </ToolCard>
  );
}

export function HmacGeneratorTool() {
  const [plain, setPlain] = useState("kovatools-payload");
  const [secret, setSecret] = useState("super-secret");
  const [algo, setAlgo] = useState<
    "MD5" | "SHA1" | "SHA256" | "SHA224" | "SHA512" | "SHA384" | "SHA3" | "RIPEMD160"
  >("SHA256");
  const [enc, setEnc] = useState<HashEncoding>("Hex");

  const hmacOutput = useMemo(() => {
    const map = {
      MD5: CryptoJS.HmacMD5,
      SHA1: CryptoJS.HmacSHA1,
      SHA256: CryptoJS.HmacSHA256,
      SHA224: CryptoJS.HmacSHA224,
      SHA512: CryptoJS.HmacSHA512,
      SHA384: CryptoJS.HmacSHA384,
      SHA3: CryptoJS.HmacSHA3,
      RIPEMD160: CryptoJS.HmacRIPEMD160,
    };
    return formatDigest(map[algo](plain, secret), enc);
  }, [plain, secret, algo, enc]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Plain text to compute hash</FieldLabel>
          <TextArea value={plain} onChange={setPlain} rows={3} />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <FieldLabel>Secret key</FieldLabel>
            <TextInput value={secret} onChange={setSecret} />
          </div>
          <SelectField
            label="Hashing function"
            value={algo}
            onChange={setAlgo}
            options={["SHA256", "SHA512", "SHA1", "MD5", "SHA224", "SHA384", "SHA3", "RIPEMD160"]}
          />
          <SelectField
            label="Output encoding"
            value={enc}
            onChange={setEnc}
            options={["Hex", "Base64", "Base64url", "Bin"]}
          />
        </div>
        <InputCopyable label="HMAC Digest" value={hmacOutput} />
      </div>
    </ToolCard>
  );
}

export function RsaKeyPairGeneratorTool() {
  const [bits, setBits] = useState<number>(2048);
  const [loading, setLoading] = useState(false);
  const [keys, setKeys] = useState<{ publicKeyPem: string; privateKeyPem: string }>({
    publicKeyPem: "",
    privateKeyPem: "",
  });

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const pair = await generateKeyPair({ bits });
      setKeys(pair);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ToolCard>
      <div className="flex flex-wrap items-end gap-4">
        <div className="w-48">
          <FieldLabel>Key size (bits)</FieldLabel>
          <TextInput
            type="number"
            value={bits}
            onChange={(v) => setBits(Math.max(512, Math.min(4096, Number(v) || 2048)))}
          />
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#262522] px-5 text-xs font-medium text-white hover:bg-[#3A3833] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          {loading ? "Generating RSA key pair..." : "Generate RSA key pair"}
        </button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <TextareaCopyable
          label="Public Key (PEM)"
          value={keys.publicKeyPem}
          rows={10}
          downloadFilename="public_key.pem"
          placeholder="Click 'Generate RSA key pair' to create PEM keys..."
        />
        <TextareaCopyable
          label="Private Key (PEM)"
          value={keys.privateKeyPem}
          rows={10}
          downloadFilename="private_key.pem"
          placeholder="Click 'Generate RSA key pair' to create PEM keys..."
        />
      </div>
    </ToolCard>
  );
}

export function PasswordStrengthAnalyserTool() {
  const [password, setPassword] = useState("KovaTools#2026!Secure");

  const analysis = useMemo(
    () => getPasswordCrackTimeEstimation({ password }),
    [password]
  );

  return (
    <ToolCard>
      <div className="space-y-5">
        <div>
          <FieldLabel>Enter a password to evaluate</FieldLabel>
          <TextInput value={password} onChange={setPassword} placeholder="Type a password..." />
        </div>

        <div className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-5 text-center">
          <div className="text-xs font-medium text-[#666662]">
            Estimated duration to crack with brute force
          </div>
          <div className="mt-1.5 text-2xl font-semibold tracking-tight text-[#141413]">
            {analysis.crackDurationFormatted}
          </div>
          <div className="mt-1 text-xs text-[#666662]">
            Score: {Math.round(analysis.score * 100)} / 100 · Entropy: {Math.round(analysis.entropy)} bits
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#E5E5E0] bg-white p-3.5">
            <div className="text-[11px] text-[#666662]">Length</div>
            <div className="mt-1 font-mono text-lg font-medium">{analysis.passwordLength}</div>
          </div>
          <div className="rounded-xl border border-[#E5E5E0] bg-white p-3.5">
            <div className="text-[11px] text-[#666662]">Entropy</div>
            <div className="mt-1 font-mono text-lg font-medium">{Math.round(analysis.entropy)} bits</div>
          </div>
          <div className="rounded-xl border border-[#E5E5E0] bg-white p-3.5">
            <div className="text-[11px] text-[#666662]">Charset size</div>
            <div className="mt-1 font-mono text-lg font-medium">{analysis.charsetLength}</div>
          </div>
          <div className="rounded-xl border border-[#E5E5E0] bg-white p-3.5">
            <div className="text-[11px] text-[#666662]">Crack seconds</div>
            <div className="mt-1 font-mono text-lg font-medium">
              {analysis.secondsToCrack < 1 ? "< 1s" : analysis.secondsToCrack.toExponential(2)}
            </div>
          </div>
        </div>
      </div>
    </ToolCard>
  );
}

export function PdfSignatureCheckerTool() {
  const [signatures, setSignatures] = useState<Array<Record<string, unknown>>>([]);
  const [status, setStatus] = useState<string>("");

  const handleFile = async (file?: File) => {
    if (!file) return;
    setStatus("Inspecting PDF signatures...");
    try {
      const buffer = await file.arrayBuffer();
      const text = new TextDecoder("latin1").decode(new Uint8Array(buffer));
      const sigBlocks = Array.from(
        text.matchAll(/\/Type\s*\/Sig[\s\S]{0,1200}?\/Contents\s*<([0-9A-Fa-f]+)>/g)
      );
      if (sigBlocks.length === 0) {
        setSignatures([]);
        setStatus(`No embedded digital signatures found in ${file.name}`);
        return;
      }
      const parsed = sigBlocks.map((m, idx) => {
        const block = m[0];
        const hex = m[1].replace(/0+$/, "");
        const reason = block.match(/\/Reason\s*\(([^)]*)\)/)?.[1];
        const signer = block.match(/\/Name\s*\(([^)]*)\)/)?.[1];
        const subFilter = block.match(/\/SubFilter\s*\/([^\s/]+)/)?.[1];
        const date = block.match(/\/M\s*\(([^)]*)\)/)?.[1];
        let certificates: Array<{ subject: string; issuer: string }> = [];
        try {
          const derBytes = forge.util.hexToBytes(hex.length % 2 === 0 ? hex : `${hex}0`);
          const asn1 = forge.asn1.fromDer(derBytes);
          const p7 = forge.pkcs7.messageFromAsn1(asn1) as unknown as {
            certificates?: Array<{
              subject: { attributes: Array<{ shortName?: string; value?: string }> };
              issuer: { attributes: Array<{ shortName?: string; value?: string }> };
            }>;
          };
          certificates = (p7.certificates ?? []).map((c) => ({
            subject: c.subject.attributes.map((a) => `${a.shortName}=${a.value}`).join(", "),
            issuer: c.issuer.attributes.map((a) => `${a.shortName}=${a.value}`).join(", "),
          }));
        } catch {
          // fallback to PDF dictionary metadata
        }
        return {
          signatureIndex: idx + 1,
          signer: signer || "Embedded Signer",
          subFilter: subFilter || "adbe.pkcs7.detached",
          reason: reason || undefined,
          signingTime: date || undefined,
          certificates,
        };
      });
      setSignatures(parsed);
      setStatus(`Found ${parsed.length} signature(s) in ${file.name}`);
    } catch {
      setSignatures([]);
      setStatus("Could not parse PDF signatures from this file.");
    }
  };

  return (
    <ToolCard>
      <div className="rounded-2xl border border-dashed border-[#E5E5E0] bg-[#F7F7F5] p-8 text-center">
        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="text-xs text-[#666662] file:mr-3 file:rounded-full file:border-0 file:bg-[#262522] file:px-4 file:py-2 file:text-xs file:font-medium file:text-white hover:file:bg-[#3A3833]"
        />
        <p className="mt-3 text-xs text-[#666662]">
          PDF files are parsed strictly in browser memory and never uploaded.
        </p>
      </div>
      {status && <p className="mt-4 text-sm font-medium text-[#141413]">{status}</p>}
      {signatures.length > 0 && (
        <pre className="mt-3 max-h-80 overflow-auto rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-4 font-mono text-xs text-[#141413]">
          {JSON.stringify(signatures, null, 2)}
        </pre>
      )}
    </ToolCard>
  );
}
