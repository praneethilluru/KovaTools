"use client";

import React from "react";
import {
  BcryptTool,
  Bip39GeneratorTool,
  EncryptionTool,
  HashTextTool,
  HmacGeneratorTool,
  PasswordStrengthAnalyserTool,
  PdfSignatureCheckerTool,
  RsaKeyPairGeneratorTool,
  TokenGeneratorTool,
  UlidGeneratorTool,
  UuidGeneratorTool,
} from "@/components/tools/suites/CryptoTools";
import {
  Base64FileConverterTool,
  Base64StringConverterTool,
  BaseConverterTool,
  CaseConverterTool,
  ColorConverterTool,
  DateConverterTool,
  RomanNumeralConverterTool,
  TextToBinaryTool,
  TextToNatoAlphabetTool,
  TextToUnicodeTool,
} from "@/components/tools/suites/ConverterToolsA";
import {
  JsonToTomlTool,
  JsonToXmlTool,
  JsonToYamlTool,
  ListConverterTool,
  MarkdownToHtmlTool,
  TomlToJsonTool,
  TomlToYamlTool,
  XmlToJsonTool,
  YamlToJsonTool,
  YamlToTomlTool,
} from "@/components/tools/suites/ConverterToolsB";
import {
  BasicAuthGeneratorTool,
  HtmlEntitiesTool,
  HttpStatusCodesTool,
  JwtParserTool,
  OgMetaGeneratorTool,
  OtpGeneratorTool,
  UrlEncoderTool,
  UrlParserTool,
} from "@/components/tools/suites/WebAuthToolsA";
import {
  DeviceInformationTool,
  HtmlWysiwygEditorTool,
  JsonDiffTool,
  KeycodeInfoTool,
  MimeTypesTool,
  SafelinkDecoderTool,
  SlugifyStringTool,
  UserAgentParserTool,
} from "@/components/tools/suites/WebAuthToolsB";
import {
  ChmodCalculatorTool,
  CrontabGeneratorTool,
  DockerRunToComposeTool,
  JsonMinifyTool,
  JsonPrettifyTool,
  RegexTesterTool,
  SqlPrettifyTool,
} from "@/components/tools/suites/DevelopmentToolsA";
import {
  EmailNormalizerTool,
  GitMemoTool,
  JsonToCsvTool,
  RandomPortGeneratorTool,
  RegexMemoTool,
  XmlFormatterTool,
  YamlPrettifyTool,
} from "@/components/tools/suites/DevelopmentToolsB";
import {
  Ipv4AddressConverterTool,
  Ipv4RangeExpanderTool,
  Ipv4SubnetCalculatorTool,
  Ipv6UlaGeneratorTool,
  MacAddressGeneratorTool,
  MacAddressLookupTool,
} from "@/components/tools/suites/NetworkTools";
import {
  BenchmarkBuilderTool,
  CameraRecorderTool,
  ChronometerTool,
  EtaCalculatorTool,
  MathEvaluatorTool,
  PercentageCalculatorTool,
  QrCodeGeneratorTool,
  SvgPlaceholderGeneratorTool,
  TemperatureConverterTool,
  WifiQrCodeGeneratorTool,
} from "@/components/tools/suites/MediaMathMeasurementTools";
import {
  AsciiTextDrawerTool,
  EmojiPickerTool,
  IbanValidatorAndParserTool,
  LoremIpsumGeneratorTool,
  NumeronymGeneratorTool,
  PhoneParserAndFormatterTool,
  StringObfuscatorTool,
  TextDiffTool,
  TextStatisticsTool,
} from "@/components/tools/suites/TextDataTools";

const TOOL_COMPONENTS: Record<string, React.ComponentType> = {
  // Crypto (11)
  "token-generator": TokenGeneratorTool,
  "hash-text": HashTextTool,
  hash: HashTextTool,
  bcrypt: BcryptTool,
  "uuid-generator": UuidGeneratorTool,
  "ulid-generator": UlidGeneratorTool,
  encryption: EncryptionTool,
  cypher: EncryptionTool,
  "bip39-generator": Bip39GeneratorTool,
  "hmac-generator": HmacGeneratorTool,
  "rsa-key-pair-generator": RsaKeyPairGeneratorTool,
  "password-strength-analyser": PasswordStrengthAnalyserTool,
  "pdf-signature-checker": PdfSignatureCheckerTool,

  // Converters (20)
  "date-converter": DateConverterTool,
  "base-converter": BaseConverterTool,
  "roman-numeral-converter": RomanNumeralConverterTool,
  "base64-string-converter": Base64StringConverterTool,
  "base64-converter": Base64StringConverterTool,
  "base64-file-converter": Base64FileConverterTool,
  "color-converter": ColorConverterTool,
  "color-picker-converter": ColorConverterTool,
  "case-converter": CaseConverterTool,
  "text-to-nato-alphabet": TextToNatoAlphabetTool,
  "text-to-binary": TextToBinaryTool,
  "text-to-unicode": TextToUnicodeTool,
  "yaml-to-json-converter": YamlToJsonTool,
  "yaml-to-toml": YamlToTomlTool,
  "json-to-yaml-converter": JsonToYamlTool,
  "json-to-toml": JsonToTomlTool,
  "list-converter": ListConverterTool,
  "toml-to-json": TomlToJsonTool,
  "toml-to-yaml": TomlToYamlTool,
  "xml-to-json": XmlToJsonTool,
  "json-to-xml": JsonToXmlTool,
  "markdown-to-html": MarkdownToHtmlTool,

  // Web & Auth (16)
  "jwt-parser": JwtParserTool,
  "url-parser": UrlParserTool,
  "url-encoder": UrlEncoderTool,
  "otp-generator": OtpGeneratorTool,
  "http-status-codes": HttpStatusCodesTool,
  "basic-auth-generator": BasicAuthGeneratorTool,
  "og-meta-generator": OgMetaGeneratorTool,
  "html-entities": HtmlEntitiesTool,
  "device-information": DeviceInformationTool,
  "mime-types": MimeTypesTool,
  "keycode-info": KeycodeInfoTool,
  "slugify-string": SlugifyStringTool,
  "html-wysiwyg-editor": HtmlWysiwygEditorTool,
  "user-agent-parser": UserAgentParserTool,
  "json-diff": JsonDiffTool,
  "safelink-decoder": SafelinkDecoderTool,

  // Development (14)
  "regex-tester": RegexTesterTool,
  "sql-prettify": SqlPrettifyTool,
  "chmod-calculator": ChmodCalculatorTool,
  "docker-run-to-docker-compose-converter": DockerRunToComposeTool,
  "crontab-generator": CrontabGeneratorTool,
  "json-prettify": JsonPrettifyTool,
  "json-viewer": JsonPrettifyTool,
  "json-minify": JsonMinifyTool,
  "json-to-csv": JsonToCsvTool,
  "xml-formatter": XmlFormatterTool,
  "yaml-prettify": YamlPrettifyTool,
  "git-memo": GitMemoTool,
  "regex-memo": RegexMemoTool,
  "random-port-generator": RandomPortGeneratorTool,
  "email-normalizer": EmailNormalizerTool,

  // Network (6)
  "ipv4-subnet-calculator": Ipv4SubnetCalculatorTool,
  "ipv4-address-converter": Ipv4AddressConverterTool,
  "ipv4-range-expander": Ipv4RangeExpanderTool,
  "mac-address-lookup": MacAddressLookupTool,
  "mac-address-generator": MacAddressGeneratorTool,
  "ipv6-ula-generator": Ipv6UlaGeneratorTool,

  // Media, Math, Measurement, Text, Data (19)
  "qrcode-generator": QrCodeGeneratorTool,
  "wifi-qrcode-generator": WifiQrCodeGeneratorTool,
  "svg-placeholder-generator": SvgPlaceholderGeneratorTool,
  "camera-recorder": CameraRecorderTool,
  "math-evaluator": MathEvaluatorTool,
  "eta-calculator": EtaCalculatorTool,
  "percentage-calculator": PercentageCalculatorTool,
  chronometer: ChronometerTool,
  "temperature-converter": TemperatureConverterTool,
  "benchmark-builder": BenchmarkBuilderTool,
  "lorem-ipsum-generator": LoremIpsumGeneratorTool,
  "text-statistics": TextStatisticsTool,
  "text-stats": TextStatisticsTool,
  "emoji-picker": EmojiPickerTool,
  "string-obfuscator": StringObfuscatorTool,
  "text-diff": TextDiffTool,
  "numeronym-generator": NumeronymGeneratorTool,
  "ascii-text-drawer": AsciiTextDrawerTool,
  "phone-parser-and-formatter": PhoneParserAndFormatterTool,
  "iban-validator-and-parser": IbanValidatorAndParserTool,
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Component = TOOL_COMPONENTS[slug];
  if (!Component) {
    return (
      <div className="rounded-2xl border border-[#E5E5E0] bg-white p-8 text-center text-sm text-[#666662]">
        Tool not found.
      </div>
    );
  }
  return <Component />;
}
