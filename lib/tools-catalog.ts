export type LandingCategory =
  | "Crypto"
  | "Converters"
  | "Web & Auth"
  | "Development"
  | "Network"
  | "Text & Data";

export type WorkspaceCategory =
  | "Crypto"
  | "Converter"
  | "Web"
  | "Images & Videos"
  | "Development"
  | "Network"
  | "Math"
  | "Measurement"
  | "Text"
  | "Data";

export type BadgeTone = "blue" | "green" | "amber" | "lavender";

export interface KovaToolMeta {
  slug: string;
  name: string;
  description: string;
  keywords: string[];
  landingCategory: LandingCategory;
  workspaceCategory: WorkspaceCategory;
  badgeTone: BadgeTone;
  iconName: string;
  featuredOnLanding?: boolean;
  isPopular?: boolean;
  aliases?: string[];
}

export const LANDING_CATEGORIES: Array<"All" | LandingCategory> = [
  "All",
  "Crypto",
  "Converters",
  "Web & Auth",
  "Development",
  "Network",
  "Text & Data",
];

export const WORKSPACE_CATEGORIES: WorkspaceCategory[] = [
  "Crypto",
  "Converter",
  "Web",
  "Images & Videos",
  "Development",
  "Network",
  "Math",
  "Measurement",
  "Text",
  "Data",
];

export const BADGE_STYLES: Record<
  BadgeTone,
  { bg: string; text: string; border: string; dot: string }
> = {
  blue: {
    bg: "bg-[#E2F2F9]",
    text: "text-[#164F6B]",
    border: "border-[#2F95C6]/25",
    dot: "bg-[#2F95C6]",
  },
  green: {
    bg: "bg-[#E6F3E7]",
    text: "text-[#205525]",
    border: "border-[#40AA4A]/25",
    dot: "bg-[#40AA4A]",
  },
  amber: {
    bg: "bg-[#FCF1D8]",
    text: "text-[#A04A08]",
    border: "border-[#D97706]/25",
    dot: "bg-[#D97706]",
  },
  lavender: {
    bg: "bg-[#E2E3F1]",
    text: "text-[#2E2D4D]",
    border: "border-[#6366F1]/20",
    dot: "bg-[#5B5FC7]",
  },
};

export const KOVA_TOOLS: KovaToolMeta[] = [
  // ==================== CRYPTO (11) ====================
  {
    slug: "token-generator",
    name: "Token Generator",
    description:
      "Generate random strings with customizable uppercase, lowercase, numbers, and symbols.",
    keywords: ["token", "random", "string", "password", "secret", "alphanumeric"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "KeyRound",
    featuredOnLanding: true,
  },
  {
    slug: "hash-text",
    name: "Hash Text",
    description:
      "Hash any text using MD5, SHA-1, SHA-256, SHA-224, SHA-512, SHA-384, SHA-3, or RIPEMD160.",
    keywords: ["hash", "md5", "sha256", "sha512", "sha3", "digest", "crypto"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "Fingerprint",
    featuredOnLanding: true,
    aliases: ["hash"],
  },
  {
    slug: "bcrypt",
    name: "Bcrypt",
    description:
      "Hash and verify passwords locally using bcrypt with configurable salt rounds.",
    keywords: ["bcrypt", "hash", "compare", "password", "salt", "rounds"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "ShieldCheck",
    featuredOnLanding: true,
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    description:
      "Generate v1, v3, v4, v5, or NIL Universally Unique Identifiers with batch export.",
    keywords: ["uuid", "v4", "v1", "v5", "guid", "identifier", "unique"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "Hash",
    featuredOnLanding: true,
    isPopular: true,
  },
  {
    slug: "ulid-generator",
    name: "ULID Generator",
    description:
      "Generate lexicographically sortable 128-bit ULID identifiers in raw or JSON formats.",
    keywords: ["ulid", "sortable", "id", "identifier", "timestamp"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "ListOrdered",
  },
  {
    slug: "encryption",
    name: "AES Encrypt / Decrypt",
    description:
      "Encrypt clear text and decrypt ciphertext using AES, TripleDES, Rabbit, or RC4.",
    keywords: ["aes", "encrypt", "decrypt", "cypher", "tripledes", "rabbit", "rc4"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "Lock",
    featuredOnLanding: true,
    aliases: ["cypher"],
  },
  {
    slug: "bip39-generator",
    name: "BIP39 Passphrase Generator",
    description:
      "Generate BIP39 mnemonic passphrases from random or custom hex entropy across 10 languages.",
    keywords: ["bip39", "mnemonic", "entropy", "seed", "passphrase", "wallet"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "BookKey",
  },
  {
    slug: "hmac-generator",
    name: "HMAC Generator",
    description:
      "Compute hash-based message authentication codes using a secret key and SHA/MD5/RIPEMD160.",
    keywords: ["hmac", "signature", "secret", "sha256", "sha512", "auth"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "KeySquare",
  },
  {
    slug: "rsa-key-pair-generator",
    name: "RSA Key Pair",
    description:
      "Generate random RSA public and private PEM certificate key pairs right in your browser.",
    keywords: ["rsa", "pem", "public", "private", "keypair", "certificate", "ssh"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "FileKey2",
    featuredOnLanding: true,
  },
  {
    slug: "password-strength-analyser",
    name: "Password Strength Analyser",
    description:
      "Evaluate password entropy, character diversity, and estimated brute-force crack times.",
    keywords: ["password", "strength", "entropy", "crack", "security"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "ShieldAlert",
  },
  {
    slug: "pdf-signature-checker",
    name: "PDF Signature Checker",
    description:
      "Inspect embedded digital signatures and certificate metadata of a local PDF file.",
    keywords: ["pdf", "signature", "certificate", "verify", "signed"],
    landingCategory: "Crypto",
    workspaceCategory: "Crypto",
    badgeTone: "amber",
    iconName: "FileCheck2",
  },

  // ==================== CONVERTERS (20) ====================
  {
    slug: "date-converter",
    name: "Date-Time & Epoch Converter",
    description:
      "Convert timestamps across ISO 8601, RFC 2822, Unix epoch, UTC, and relative formats.",
    keywords: ["date", "time", "epoch", "unix", "timestamp", "iso", "utc"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "CalendarClock",
    featuredOnLanding: true,
  },
  {
    slug: "base-converter",
    name: "Integer Base Converter",
    description:
      "Convert numbers seamlessly between binary, octal, decimal, hexadecimal, and Base64.",
    keywords: ["base", "binary", "hex", "octal", "decimal", "radix"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "ArrowLeftRight",
  },
  {
    slug: "roman-numeral-converter",
    name: "Roman Numeral Converter",
    description: "Convert Arabic integers to Roman numerals and back accurately.",
    keywords: ["roman", "numeral", "arabic", "converter"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Landmark",
  },
  {
    slug: "base64-string-converter",
    name: "Base64 Encoder/Decoder",
    description:
      "Encode and decode UTF-8 or URL-safe Base64 strings instantly with live validation.",
    keywords: ["base64", "encode", "decode", "atob", "btoa", "urlsafe"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Binary",
    featuredOnLanding: true,
    isPopular: true,
    aliases: ["base64-converter"],
  },
  {
    slug: "base64-file-converter",
    name: "Base64 File Converter",
    description:
      "Convert local files and images into Base64 data URIs or preview decoded Base64 files.",
    keywords: ["base64", "file", "image", "dataurl", "upload", "download"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileUp",
  },
  {
    slug: "color-converter",
    name: "Color Converter (HEX/RGB/HSL)",
    description:
      "Convert colors across HEX, RGB, HSL, HWB, LCH, CMYK, and named CSS colors.",
    keywords: ["color", "hex", "rgb", "hsl", "cmyk", "picker", "palette"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Palette",
    featuredOnLanding: true,
    aliases: ["color-picker-converter"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    description:
      "Transform strings into camelCase, snake_case, kebab-case, PascalCase, CONSTANT_CASE, and more.",
    keywords: ["case", "camelCase", "snake_case", "kebab", "pascal", "title"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "CaseSensitive",
  },
  {
    slug: "text-to-nato-alphabet",
    name: "Text to NATO Alphabet",
    description:
      "Convert words and identifiers into the NATO phonetic alphabet for clear voice readout.",
    keywords: ["nato", "phonetic", "alphabet", "alpha", "bravo"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Radio",
  },
  {
    slug: "text-to-binary",
    name: "Text to ASCII Binary",
    description: "Encode text into 8-bit ASCII binary strings and decode binary back to text.",
    keywords: ["binary", "ascii", "bits", "text"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Cpu",
  },
  {
    slug: "text-to-unicode",
    name: "Text to Unicode",
    description:
      "Convert text characters into Unicode HTML entities (&#...;) and back to readable text.",
    keywords: ["unicode", "codepoint", "utf", "text"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Languages",
  },
  {
    slug: "yaml-to-json-converter",
    name: "YAML to JSON",
    description: "Convert YAML configuration documents into cleanly formatted JSON.",
    keywords: ["yaml", "json", "convert", "config"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Braces",
  },
  {
    slug: "yaml-to-toml",
    name: "YAML to TOML",
    description: "Parse YAML files and transform them into valid TOML syntax.",
    keywords: ["yaml", "toml", "convert"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileCode",
  },
  {
    slug: "json-to-yaml-converter",
    name: "JSON to YAML",
    description: "Convert JSON payloads to clean, readable YAML instantaneously.",
    keywords: ["json", "yaml", "convert", "kubernetes", "ci"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileJson2",
    featuredOnLanding: true,
  },
  {
    slug: "json-to-toml",
    name: "JSON to TOML",
    description: "Transform JSON objects into TOML tables and key-value pairs.",
    keywords: ["json", "toml", "cargo", "pyproject"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileCode2",
  },
  {
    slug: "list-converter",
    name: "List Converter",
    description:
      "Sort, deduplicate, reverse, trim, prefix/suffix, and join line-based lists cleanly.",
    keywords: ["list", "sort", "dedupe", "prefix", "suffix", "join"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "ListFilter",
  },
  {
    slug: "toml-to-json",
    name: "TOML to JSON",
    description: "Parse TOML configuration syntax and output formatted JSON.",
    keywords: ["toml", "json", "parse"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Brackets",
  },
  {
    slug: "toml-to-yaml",
    name: "TOML to YAML",
    description: "Convert TOML manifests directly into YAML format.",
    keywords: ["toml", "yaml", "convert"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileCog",
  },
  {
    slug: "xml-to-json",
    name: "XML to JSON",
    description: "Parse XML trees and convert them into structured JSON objects.",
    keywords: ["xml", "json", "soap", "feed"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "Code2",
  },
  {
    slug: "json-to-xml",
    name: "JSON to XML",
    description: "Serialize JSON payloads into cleanly indented XML elements.",
    keywords: ["json", "xml", "convert"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileCode",
  },
  {
    slug: "markdown-to-html",
    name: "Markdown to HTML",
    description:
      "Render Markdown into sanitized HTML with live preview, raw source, and PDF print export.",
    keywords: ["markdown", "html", "preview", "render", "pdf"],
    landingCategory: "Converters",
    workspaceCategory: "Converter",
    badgeTone: "green",
    iconName: "FileText",
    featuredOnLanding: true,
  },

  // ==================== WEB & AUTH (16) ====================
  {
    slug: "jwt-parser",
    name: "JWT Parser",
    description:
      "Decode JSON Web Tokens and inspect header algorithms, payload claims, and timestamps.",
    keywords: ["jwt", "token", "auth", "bearer", "decode", "claims"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Key",
    featuredOnLanding: true,
    isPopular: true,
  },
  {
    slug: "url-parser",
    name: "URL Parser",
    description:
      "Break down any URL into protocol, origin, host, port, path, and query search params.",
    keywords: ["url", "parse", "query", "params", "origin", "host"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Link2",
    featuredOnLanding: true,
  },
  {
    slug: "url-encoder",
    name: "URL Encoder / Decoder",
    description: "Percent-encode and decode URL strings and query parameters safely.",
    keywords: ["url", "encode", "decode", "percent", "uri"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Link",
  },
  {
    slug: "otp-generator",
    name: "OTP Code Generator",
    description:
      "Generate and validate live 6-digit TOTP authenticator codes with secret key & QR URI.",
    keywords: ["otp", "totp", "2fa", "mfa", "authenticator", "hmac"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Smartphone",
    featuredOnLanding: true,
  },
  {
    slug: "http-status-codes",
    name: "HTTP Status Codes",
    description:
      "Searchable reference of every HTTP status code, category, and specification meaning.",
    keywords: ["http", "status", "200", "404", "500", "rest", "api"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Globe",
    featuredOnLanding: true,
  },
  {
    slug: "basic-auth-generator",
    name: "Basic Auth Header",
    description:
      "Generate a Base64 Authorization: Basic header from username and password credentials.",
    keywords: ["basic", "auth", "authorization", "header", "credentials"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Shield",
    featuredOnLanding: true,
  },
  {
    slug: "og-meta-generator",
    name: "Open Graph Meta Generator",
    description:
      "Build complete Open Graph, Twitter Card, and HTML social sharing meta tags.",
    keywords: ["open graph", "og", "meta", "seo", "twitter", "social"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Tags",
    featuredOnLanding: true,
  },
  {
    slug: "html-entities",
    name: "HTML Entities Escape",
    description: "Escape or unescape special HTML characters (<, >, &, \", ').",
    keywords: ["html", "entities", "escape", "unescape", "xss"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Code",
  },
  {
    slug: "device-information",
    name: "Device Information",
    description:
      "Inspect your browser viewport, screen resolution, DPR, color depth, and platform details.",
    keywords: ["device", "screen", "viewport", "dpr", "browser"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Monitor",
  },
  {
    slug: "mime-types",
    name: "MIME Types",
    description: "Look up MIME content types from file extensions and vice-versa.",
    keywords: ["mime", "content-type", "extension", "headers"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "FileType",
  },
  {
    slug: "keycode-info",
    name: "Keycode Info",
    description:
      "Press any key to inspect event.key, event.code, keyCode, location, and modifiers.",
    keywords: ["keycode", "keyboard", "event", "shortcut", "key"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Keyboard",
  },
  {
    slug: "slugify-string",
    name: "Slugify String",
    description: "Convert arbitrary titles and Unicode strings into clean URL-safe slugs.",
    keywords: ["slug", "slugify", "url", "kebab"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Sparkles",
  },
  {
    slug: "html-wysiwyg-editor",
    name: "HTML WYSIWYG Editor",
    description:
      "Compose rich formatted content visually and copy the clean generated HTML source.",
    keywords: ["html", "wysiwyg", "rich text", "editor"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "PenTool",
  },
  {
    slug: "user-agent-parser",
    name: "User-Agent Parser",
    description:
      "Parse browser, rendering engine, OS, CPU architecture, and device info from UA strings.",
    keywords: ["user-agent", "ua", "browser", "os", "device"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "Compass",
  },
  {
    slug: "json-diff",
    name: "JSON Diff",
    description:
      "Deep-compare two JSON payloads and inspect structural additions, removals, and updates.",
    keywords: ["json", "diff", "compare", "patch", "object"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "GitCompare",
  },
  {
    slug: "safelink-decoder",
    name: "Outlook Safelink Decoder",
    description: "Extract the clean original target URL from wrapped Microsoft SafeLinks.",
    keywords: ["safelink", "outlook", "decoder", "url"],
    landingCategory: "Web & Auth",
    workspaceCategory: "Web",
    badgeTone: "blue",
    iconName: "MailCheck",
  },

  // ==================== DEVELOPMENT (14) ====================
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description:
      "Test regular expressions against sample text with flags, match indices, and group captures.",
    keywords: ["regex", "regexp", "match", "pattern", "groups", "flags"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Regex",
    featuredOnLanding: true,
    isPopular: true,
  },
  {
    slug: "sql-prettify",
    name: "SQL Prettify",
    description:
      "Format and indent SQL queries across PostgreSQL, MySQL, BigQuery, SQLite, and Transact-SQL.",
    keywords: ["sql", "prettify", "format", "postgres", "mysql", "query"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Database",
    featuredOnLanding: true,
  },
  {
    slug: "chmod-calculator",
    name: "Chmod Calculator",
    description:
      "Compute Unix file permissions in octal (755), symbolic (-rwxr-xr-x), and chmod commands.",
    keywords: ["chmod", "permissions", "octal", "unix", "linux"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Terminal",
    featuredOnLanding: true,
  },
  {
    slug: "docker-run-to-docker-compose-converter",
    name: "Docker Run → Compose",
    description:
      "Transform complex `docker run` CLI commands into clean `docker-compose.yml` definitions.",
    keywords: ["docker", "compose", "container", "yaml", "cli"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Container",
    featuredOnLanding: true,
  },
  {
    slug: "crontab-generator",
    name: "Crontab Generator",
    description:
      "Build and validate cron schedule expressions with instant human-readable descriptions.",
    keywords: ["cron", "crontab", "schedule", "job", "interval"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Clock",
    featuredOnLanding: true,
  },
  {
    slug: "json-prettify",
    name: "JSON Prettify & Format",
    description:
      "Format, sort keys, and inspect JSON objects with custom indentation and syntax view.",
    keywords: ["json", "prettify", "format", "viewer", "indent"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Braces",
    isPopular: true,
    aliases: ["json-viewer"],
  },
  {
    slug: "json-minify",
    name: "JSON Minify",
    description: "Strip whitespace and compress JSON payloads to minimal byte size.",
    keywords: ["json", "minify", "compress", "compact"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Minimize2",
  },
  {
    slug: "json-to-csv",
    name: "JSON to CSV",
    description: "Convert arrays of JSON objects into CSV spreadsheets with auto-detected headers.",
    keywords: ["json", "csv", "export", "table", "spreadsheet"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Table",
  },
  {
    slug: "xml-formatter",
    name: "XML Formatter",
    description: "Prettify or collapse XML documents with configurable indentation and comments.",
    keywords: ["xml", "format", "prettify", "indent"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "FileCode2",
  },
  {
    slug: "yaml-prettify",
    name: "YAML Prettify",
    description: "Validate, sort keys, and neatly re-indent YAML documents.",
    keywords: ["yaml", "format", "prettify", "lint"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "AlignLeft",
  },
  {
    slug: "git-memo",
    name: "Git Cheatsheet",
    description:
      "Quick-reference guide to everyday Git commands for branching, rebasing, stashing, and recovery.",
    keywords: ["git", "cheatsheet", "rebase", "cherry-pick", "reset"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "GitBranch",
  },
  {
    slug: "regex-memo",
    name: "Regex Cheatsheet",
    description:
      "Concise JavaScript Regular Expression reference covering anchors, quantifiers, and lookarounds.",
    keywords: ["regex", "cheatsheet", "lookahead", "character class"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "BookOpen",
  },
  {
    slug: "random-port-generator",
    name: "Random Port Generator",
    description:
      "Pick available ephemeral and non-privileged port numbers outside reserved ranges (1024–65535).",
    keywords: ["port", "tcp", "udp", "random", "server"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Server",
  },
  {
    slug: "email-normalizer",
    name: "Email Normalizer",
    description:
      "Canonicalize email addresses (dots, plus-aliases, domains) for deduplication and matching.",
    keywords: ["email", "normalize", "gmail", "dedupe"],
    landingCategory: "Development",
    workspaceCategory: "Development",
    badgeTone: "lavender",
    iconName: "Mail",
  },

  // ==================== NETWORK (6) ====================
  {
    slug: "ipv4-subnet-calculator",
    name: "IPv4 Subnet Calculator",
    description:
      "Calculate CIDR netmasks, network/broadcast addresses, wildcard masks, and usable host ranges.",
    keywords: ["ipv4", "subnet", "cidr", "netmask", "broadcast", "ip"],
    landingCategory: "Network",
    workspaceCategory: "Network",
    badgeTone: "blue",
    iconName: "Network",
    featuredOnLanding: true,
  },
  {
    slug: "ipv4-address-converter",
    name: "IPv4 Address Converter",
    description:
      "Convert IPv4 addresses into 32-bit decimal, binary, hexadecimal, and IPv6-mapped formats.",
    keywords: ["ipv4", "decimal", "binary", "hex", "ipv6"],
    landingCategory: "Network",
    workspaceCategory: "Network",
    badgeTone: "blue",
    iconName: "Binary",
  },
  {
    slug: "ipv4-range-expander",
    name: "IPv4 Range Expander",
    description:
      "Calculate the smallest enclosing CIDR block from a start and end IPv4 address.",
    keywords: ["ipv4", "range", "cidr", "subnet"],
    landingCategory: "Network",
    workspaceCategory: "Network",
    badgeTone: "blue",
    iconName: "MoveHorizontal",
  },
  {
    slug: "mac-address-lookup",
    name: "MAC Address Lookup",
    description: "Identify hardware vendor and manufacturer OUI details from any MAC address.",
    keywords: ["mac", "oui", "vendor", "lookup", "hardware"],
    landingCategory: "Network",
    workspaceCategory: "Network",
    badgeTone: "blue",
    iconName: "Search",
  },
  {
    slug: "mac-address-generator",
    name: "MAC Address Generator",
    description:
      "Generate batches of valid MAC addresses with custom OUI prefixes, separators, and case.",
    keywords: ["mac", "generator", "network", "address"],
    landingCategory: "Network",
    workspaceCategory: "Network",
    badgeTone: "blue",
    iconName: "Cpu",
  },
  {
    slug: "ipv6-ula-generator",
    name: "IPv6 ULA Generator",
    description:
      "Generate RFC 4193 Unique Local IPv6 addresses derived from a MAC address and timestamp.",
    keywords: ["ipv6", "ula", "rfc4193", "private", "network"],
    landingCategory: "Network",
    workspaceCategory: "Network",
    badgeTone: "blue",
    iconName: "Wifi",
  },

  // ==================== TEXT & DATA / MEDIA / MATH (19) ====================
  {
    slug: "qrcode-generator",
    name: "QR Code Generator",
    description:
      "Generate crisp PNG/SVG QR codes with custom foreground/background colors and error correction.",
    keywords: ["qr", "qrcode", "svg", "png", "barcode"],
    landingCategory: "Text & Data",
    workspaceCategory: "Images & Videos",
    badgeTone: "green",
    iconName: "QrCode",
  },
  {
    slug: "wifi-qrcode-generator",
    name: "WiFi QR Code Generator",
    description:
      "Create scannable WiFi join QR codes supporting WPA/WPA2, WEP, and hidden SSIDs.",
    keywords: ["wifi", "qr", "ssid", "wpa", "network"],
    landingCategory: "Text & Data",
    workspaceCategory: "Images & Videos",
    badgeTone: "green",
    iconName: "Wifi",
  },
  {
    slug: "svg-placeholder-generator",
    name: "SVG Placeholder Generator",
    description:
      "Generate custom-sized SVG placeholder graphics as markup or Base64 data URIs.",
    keywords: ["svg", "placeholder", "mockup", "image", "dimensions"],
    landingCategory: "Text & Data",
    workspaceCategory: "Images & Videos",
    badgeTone: "green",
    iconName: "Image",
  },
  {
    slug: "camera-recorder",
    name: "Camera Recorder",
    description:
      "Capture snapshots or record local video clips directly from your webcam without uploads.",
    keywords: ["camera", "webcam", "video", "photo", "recorder"],
    landingCategory: "Text & Data",
    workspaceCategory: "Images & Videos",
    badgeTone: "green",
    iconName: "Camera",
  },
  {
    slug: "math-evaluator",
    name: "Math Evaluator",
    description:
      "Evaluate mathematical expressions with trigonometry, logarithms, roots, and constants.",
    keywords: ["math", "calculator", "expression", "sqrt", "sin", "cos"],
    landingCategory: "Text & Data",
    workspaceCategory: "Math",
    badgeTone: "amber",
    iconName: "Calculator",
  },
  {
    slug: "eta-calculator",
    name: "ETA Calculator",
    description:
      "Estimate completion time and remaining duration from item progress and processing rate.",
    keywords: ["eta", "time", "duration", "estimate", "progress"],
    landingCategory: "Text & Data",
    workspaceCategory: "Math",
    badgeTone: "amber",
    iconName: "Hourglass",
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    description: "Compute percentage values, ratios, and percentage increases or decreases.",
    keywords: ["percentage", "percent", "ratio", "math"],
    landingCategory: "Text & Data",
    workspaceCategory: "Math",
    badgeTone: "amber",
    iconName: "Percent",
  },
  {
    slug: "chronometer",
    name: "Chronometer",
    description: "High-precision browser stopwatch with millisecond readout and lap timing.",
    keywords: ["chronometer", "stopwatch", "timer", "elapsed"],
    landingCategory: "Text & Data",
    workspaceCategory: "Measurement",
    badgeTone: "amber",
    iconName: "Timer",
  },
  {
    slug: "temperature-converter",
    name: "Temperature Converter",
    description:
      "Convert live between Kelvin, Celsius, Fahrenheit, Rankine, Delisle, Newton, Réaumur, and Rømer.",
    keywords: ["temperature", "celsius", "fahrenheit", "kelvin"],
    landingCategory: "Text & Data",
    workspaceCategory: "Measurement",
    badgeTone: "amber",
    iconName: "Thermometer",
  },
  {
    slug: "benchmark-builder",
    name: "Benchmark Builder",
    description:
      "Record execution run timings across suites and compare mean and variance metrics.",
    keywords: ["benchmark", "performance", "mean", "variance", "timing"],
    landingCategory: "Text & Data",
    workspaceCategory: "Measurement",
    badgeTone: "amber",
    iconName: "Gauge",
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    description:
      "Generate customizable placeholder paragraphs, sentences, or words in plain text or HTML.",
    keywords: ["lorem", "ipsum", "placeholder", "dummy", "text"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "AlignJustify",
  },
  {
    slug: "text-statistics",
    name: "Text Statistics",
    description: "Count characters, words, lines, and UTF-8 byte size of any text snippet.",
    keywords: ["text", "stats", "word count", "bytes", "characters"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "FileBarChart2",
    aliases: ["text-stats"],
  },
  {
    slug: "emoji-picker",
    name: "Emoji Picker",
    description:
      "Search emojis by keyword and copy the glyph, Unicode code points, or escape sequence.",
    keywords: ["emoji", "unicode", "picker", "symbols"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "Smile",
  },
  {
    slug: "string-obfuscator",
    name: "String Obfuscator",
    description:
      "Mask secrets, API keys, and IBANs while keeping configurable leading/trailing characters.",
    keywords: ["obfuscate", "mask", "redact", "secret", "token"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "EyeOff",
  },
  {
    slug: "text-diff",
    name: "Text Diff",
    description:
      "Compare two text blocks side-by-side or inline with line-by-line additions and deletions.",
    keywords: ["diff", "compare", "text", "patch"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "FileDiff",
  },
  {
    slug: "numeronym-generator",
    name: "Numeronym Generator",
    description:
      "Convert long technical terms into compact numeronyms like i18n, k8s, and a11y.",
    keywords: ["numeronym", "i18n", "a11y", "l10n", "abbreviation"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "Type",
  },
  {
    slug: "ascii-text-drawer",
    name: "ASCII Art Text Generator",
    description:
      "Render FIGlet ASCII banners across classic monospace fonts with adjustable width.",
    keywords: ["ascii", "figlet", "banner", "art", "text"],
    landingCategory: "Text & Data",
    workspaceCategory: "Text",
    badgeTone: "green",
    iconName: "Sparkle",
  },
  {
    slug: "phone-parser-and-formatter",
    name: "Phone Parser & Formatter",
    description:
      "Validate and format international phone numbers with country, carrier type, and E.164.",
    keywords: ["phone", "e164", "format", "country", "validate"],
    landingCategory: "Text & Data",
    workspaceCategory: "Data",
    badgeTone: "blue",
    iconName: "Phone",
  },
  {
    slug: "iban-validator-and-parser",
    name: "IBAN Validator & Parser",
    description:
      "Validate IBAN numbers and inspect country code, BBAN, QR-IBAN status, and friendly format.",
    keywords: ["iban", "bank", "bban", "bic", "validate"],
    landingCategory: "Text & Data",
    workspaceCategory: "Data",
    badgeTone: "blue",
    iconName: "Landmark",
  },
];

export function findToolBySlug(slug: string): KovaToolMeta | undefined {
  return KOVA_TOOLS.find(
    (tool) => tool.slug === slug || tool.aliases?.includes(slug)
  );
}
