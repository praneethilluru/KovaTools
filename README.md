# KovaTools

> **Every developer utility, fast and local.**  
> An all-in-one, 100% client-side developer utility suite with **86+ tools** for encoding, formatting, hashing, parsing, cryptography, and networking—running completely inside your browser or as a standalone Windows desktop app with zero tracking.

Made by **Praneeth Reddy Illuru** · [praneethilluru@gmail.com](mailto:praneethilluru@gmail.com) · [GitHub](https://github.com/praneethilluru/KovaTools)

---

## Highlights

- **86+ Client-Side Utilities**: JWT parser, JSON prettify & diff, UUID/ULID/token generator, regex tester, hash digests, Bcrypt, AES encryption, RSA PEM key pairs, YAML/TOML/XML/CSV converters, IPv4 CIDR subnet calculator, QR generators, and more.
- **100% Local Execution**: Every hash, token, key pair, and payload stays strictly in browser/desktop memory—zero server uploads and zero telemetry.
- **Instant Command Palette (`⌘K` / `Ctrl+K`)**: Jump straight to any utility from anywhere in the app, and star favorites in `localStorage`.
- **Interactive Landing Sandbox**: Test JWT decoding, JSON formatting & diffing, UUID/ULID/256-bit secret generation, and live Regex matching directly on the home page.
- **Web + Windows Desktop**: Deploy online as a static or Next.js site, or run offline on Windows via the **Normal Installer** or **Portable `.exe`**.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) | Static/SSG routing (`/`, `/tools`, `/tools/[slug]`, `/about`, `/privacy`, `/contact`) |
| **Language** | TypeScript 5 | End-to-end type safety across UI, tool catalog, and utility services |
| **UI Library** | React 19 | Component architecture and interactive client-side tool state |
| **Styling** | Tailwind CSS 4 | Warm alabaster paper theme (`#F7F7F5`), responsive grids, and typography (`Inter` + `JetBrains Mono`) |
| **Animations** | Framer Motion | Splash intro, `layoutId` pill indicators, card hover lifts, and tab transitions |
| **Icons** | Lucide React | Crisp vector iconography across all 86 utilities and navigation |
| **Desktop Packaging** | Electron + Electron Builder | Windows NSIS Installer (`Setup.exe`) and standalone Portable (`Portable.exe`) |
| **Cryptography & Auth** | `crypto-js`, `bcryptjs`, `node-forge`, `jwt-decode`, `uuid`, `ulid`, `@it-tools/bip39` | Client-side hashing, HMAC, AES/TripleDES, Bcrypt, RSA PEM keys, JWT inspection, TOTP, BIP39 |
| **Data & Formats** | `yaml`, `smol-toml`, `xml-js`, `xml-formatter`, `json5`, `sql-formatter`, `markdown-it`, `dompurify`, `diff` | Parsing, formatting, and diffing JSON, YAML, TOML, XML, SQL, CSV, and Markdown |
| **Networking & Parsing** | `netmask`, `oui-data`, `ua-parser-js`, `libphonenumber-js`, `ibantools`, `composerize-ts`, `cronstrue`, `cron-validator` | IPv4 CIDR/range math, MAC OUI lookup, Docker Compose conversion, Cron, Phone, IBAN |
| **Media & Math** | `qrcode`, `colord`, `mathjs`, `figlet`, `date-fns`, `change-case` | QR/WiFi QR codes, HEX/RGB/HSL/CMYK colors, math evaluation, ASCII banners, timestamps |

---

## Tool Suite Overview (86 Utilities)

| Category | Count | Included Tools |
| :--- | :---: | :--- |
| **Crypto** | 11 | Token Generator, Hash Text, Bcrypt, UUID Generator, ULID Generator, AES Encrypt/Decrypt, BIP39 Generator, HMAC Generator, RSA Key Pair, Password Strength Analyser, PDF Signature Checker |
| **Converters** | 20 | Date-Time & Epoch, Integer Base, Roman Numerals, Base64 String & File, Color (HEX/RGB/HSL), Case Converter, NATO Alphabet, ASCII Binary, Unicode, JSON ↔ YAML / TOML / XML, List Converter, Markdown to HTML |
| **Web & Auth** | 16 | JWT Parser, URL Parser & Encoder, OTP Code Generator, HTTP Status Codes, Basic Auth Header, Open Graph Meta Generator, HTML Entities, Device Info, MIME Types, Keycode Info, Slugify, HTML WYSIWYG, User-Agent Parser, JSON Diff, Safelink Decoder |
| **Development** | 14 | Regex Tester, SQL Prettify, Chmod Calculator, Docker Run → Compose, Crontab Generator, JSON Prettify & Minify, JSON to CSV, XML Formatter, YAML Prettify, Git & Regex Cheatsheets, Random Port Generator, Email Normalizer |
| **Network** | 6 | IPv4 Subnet Calculator, IPv4 Address Converter, IPv4 Range Expander, MAC Address Lookup, MAC Address Generator, IPv6 ULA Generator |
| **Images, Math, Text & Data** | 19 | QR & WiFi QR Code Generators, SVG Placeholder, Camera Recorder, Math Evaluator, ETA & Percentage Calculators, Chronometer, Temperature Converter, Benchmark Builder, Lorem Ipsum, Text Stats, Emoji Picker, String Obfuscator, Text Diff, Numeronym, ASCII Art, Phone & IBAN Parsers |

---

## Project Structure

```text
KovaTools/
├── app/
│   ├── page.tsx                  # Landing page (Intro, Navbar, Hero Sandbox, Explorer, Workflows, Meadow Footer)
│   ├── layout.tsx                # Root metadata, Inter + JetBrains Mono fonts, app shell provider
│   ├── globals.css               # Theme tokens, Meadow Footer haze & reduced-motion styles
│   ├── about/page.tsx            # About KovaTools
│   ├── privacy/page.tsx          # Client-side Privacy Policy
│   ├── contact/page.tsx          # Contact page (Praneeth Reddy Illuru)
│   └── tools/
│       ├── page.tsx              # Full 86-tool searchable workspace
│       └── [slug]/page.tsx       # Static-generated route for every tool & alias
├── components/
│   ├── landing/                  # Modular landing sections (Navbar, HeroSandbox, ToolExplorer, WorkflowSwitcher, MeadowFooter, etc.)
│   ├── shared/                   # AppShellProvider (⌘K + favorites) & ToolIcon
│   └── tools/                    # WorkspaceShell, ToolRegistry, ToolUI & 10 category tool suites
├── electron/
│   └── main.cjs                  # Electron desktop wrapper serving static export over 127.0.0.1
├── lib/
│   ├── tools-catalog.ts          # Single source of truth for all 86 tools
│   ├── legacy-utils/             # Shared pure TypeScript helpers
│   └── tool-services/            # Pure TypeScript domain algorithms
└── public/                       # Favicons, app icons, robots.txt, humans.txt
```

---

## Getting Started

### Local Web Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` for the landing page and `http://localhost:3000/tools` for the full utility workspace.

### Production Web Build & Static Export

```bash
# Standard Next.js production build (Vercel / Node.js)
npm run build
npm run start

# Pure static HTML/CSS/JS export to ./out (Cloudflare Pages / Netlify / GitHub Pages)
npm run build:static
```

### Windows Desktop App (Installer + Portable)

```bash
npm run dist:win
```

Generates both Windows executables inside `dist-win/`:
- `KovaTools-Setup-1.0.0.exe` — Standard NSIS installer (Start Menu & Desktop shortcuts)
- `KovaTools-Portable-1.0.0.exe` — Standalone portable executable (runs with zero installation)

---

## Author & Contact

**Praneeth Reddy Illuru**  
- Email: [praneethilluru@gmail.com](mailto:praneethilluru@gmail.com)  
- GitHub: [https://github.com/praneethilluru/KovaTools](https://github.com/praneethilluru/KovaTools)
