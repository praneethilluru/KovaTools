"use client";

import React, { useMemo, useState } from "react";
import { Netmask } from "netmask";
import ouiDb from "oui-data";
import { RefreshCw } from "lucide-react";
import {
  ErrorBanner,
  FieldLabel,
  InputCopyable,
  SelectField,
  TextareaCopyable,
  TextInput,
  ToolCard,
} from "@/components/tools/ToolUI";
import { getIPClass } from "@/lib/tool-services/ipv4-subnet-calculator/ipv4-subnet-calculator.models";
import {
  ipv4ToInt,
  ipv4ToIpv6,
  isValidIpv4,
} from "@/lib/tool-services/ipv4-address-converter/ipv4-address-converter.service";
import { convertBase } from "@/lib/tool-services/integer-base-converter/integer-base-converter.model";
import { calculateCidr } from "@/lib/tool-services/ipv4-range-expander/ipv4-range-expander.service";
import { generateRandomMacAddress } from "@/lib/tool-services/mac-address-generator/mac-adress-generator.models";
import CryptoJS from "crypto-js";

export function Ipv4SubnetCalculatorTool() {
  const [cidr, setCidr] = useState("192.168.0.1/24");

  const parsed = useMemo(() => {
    try {
      const block = new Netmask(cidr.trim());
      return {
        error: "",
        rows: [
          { label: "Netmask", value: block.toString() },
          { label: "Network address", value: block.base },
          { label: "Network mask", value: block.mask },
          { label: "Network mask in binary", value: convertBase({ value: String(block.maskLong), fromBase: 10, toBase: 2 }).padStart(32, "0") },
          { label: "CIDR notation", value: `/${block.bitmask}` },
          { label: "Wildcard mask", value: block.hostmask },
          { label: "Network size", value: String(block.size) },
          { label: "First address", value: block.first },
          { label: "Last address", value: block.last },
          { label: "Broadcast address", value: block.broadcast || "No broadcast address" },
          { label: "IP class", value: getIPClass({ ip: block.base }) || "Unknown" },
        ],
      };
    } catch {
      return { error: "Invalid IPv4 CIDR or address", rows: [] };
    }
  }, [cidr]);

  return (
    <ToolCard>
      <FieldLabel>IPv4 address with or without CIDR mask</FieldLabel>
      <TextInput value={cidr} onChange={setCidr} mono placeholder="192.168.0.1/24" />
      <div className="mt-3">
        <ErrorBanner message={parsed.error} />
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {parsed.rows.map((r) => (
          <InputCopyable key={r.label} label={r.label} value={r.value} />
        ))}
      </div>
    </ToolCard>
  );
}

export function Ipv4AddressConverterTool() {
  const [ip, setIp] = useState("192.168.1.1");

  const valid = useMemo(() => isValidIpv4({ ip }), [ip]);
  const intVal = useMemo(() => ipv4ToInt({ ip }), [ip]);

  return (
    <ToolCard>
      <FieldLabel>The IPv4 address</FieldLabel>
      <TextInput value={ip} onChange={setIp} mono />
      {!valid && (
        <div className="mt-3">
          <ErrorBanner message="Invalid IPv4 address" />
        </div>
      )}
      {valid && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <InputCopyable label="Decimal" value={String(intVal)} />
          <InputCopyable
            label="Hexadecimal"
            value={convertBase({ value: String(intVal), fromBase: 10, toBase: 16 }).toUpperCase()}
          />
          <InputCopyable
            label="Binary"
            value={convertBase({ value: String(intVal), fromBase: 10, toBase: 2 }).padStart(32, "0")}
          />
          <InputCopyable label="IPv6" value={ipv4ToIpv6({ ip })} />
          <InputCopyable
            label="IPv6 (short)"
            value={ipv4ToIpv6({ ip, prefix: "::ffff:" })}
          />
        </div>
      )}
    </ToolCard>
  );
}

export function Ipv4RangeExpanderTool() {
  const [startIp, setStartIp] = useState("192.168.1.1");
  const [endIp, setEndIp] = useState("192.168.6.255");

  const result = useMemo(() => {
    if (!isValidIpv4({ ip: startIp }) || !isValidIpv4({ ip: endIp })) {
      return { data: null, error: "Both start and end addresses must be valid IPv4 addresses" };
    }
    const calc = calculateCidr({ startIp, endIp });
    if (!calc) {
      return { data: null, error: "Invalid IPv4 range (end address must be >= start)" };
    }
    return { data: calc, error: "" };
  }, [startIp, endIp]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel>Start address</FieldLabel>
          <TextInput value={startIp} onChange={setStartIp} mono />
        </div>
        <div>
          <FieldLabel>End address</FieldLabel>
          <TextInput value={endIp} onChange={setEndIp} mono />
        </div>
      </div>

      <div className="mt-3">
        <ErrorBanner message={result.error} />
      </div>

      {result.data && (
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <InputCopyable label="Old start" value={startIp} />
          <InputCopyable label="New start" value={result.data.newStart ?? ""} />
          <InputCopyable label="Old end" value={endIp} />
          <InputCopyable label="New end" value={result.data.newEnd ?? ""} />
          <InputCopyable label="Old range size" value={String(result.data.oldSize ?? "")} />
          <InputCopyable label="New range size" value={String(result.data.newSize ?? "")} />
          <InputCopyable label="CIDR" value={result.data.newCidr ?? ""} />
        </div>
      )}
    </ToolCard>
  );
}

export function MacAddressLookupTool() {
  const [mac, setMac] = useState("20:37:06:12:34:56");

  const vendor = useMemo(() => {
    const key = mac.trim().replace(/[.:-]/g, "").toUpperCase().substring(0, 6);
    if (key.length < 6) return undefined;
    return (ouiDb as Record<string, string>)[key];
  }, [mac]);

  return (
    <ToolCard>
      <FieldLabel>MAC address</FieldLabel>
      <TextInput value={mac} onChange={setMac} mono placeholder="20:37:06:12:34:56" />
      <div className="mt-5">
        <InputCopyable
          label="Vendor Info"
          value={vendor ?? "Unknown vendor for this address"}
          mono={false}
        />
      </div>
    </ToolCard>
  );
}

export function MacAddressGeneratorTool() {
  const [quantity, setQuantity] = useState(5);
  const [prefix, setPrefix] = useState("64:16:7F");
  const [separator, setSeparator] = useState(":");
  const [uppercase, setUppercase] = useState<"upper" | "lower">("upper");
  const [seed, setSeed] = useState(0);

  const output = useMemo(() => {
    void seed;
    const list = Array.from({ length: Math.max(1, Math.min(100, quantity)) }, () => {
      const m = generateRandomMacAddress({
        prefix,
        separator: separator === "none" ? "" : separator,
      });
      return uppercase === "upper" ? m.toUpperCase() : m.toLowerCase();
    });
    return list.join("\n");
  }, [quantity, prefix, separator, uppercase, seed]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <FieldLabel>Quantity</FieldLabel>
          <TextInput
            type="number"
            value={quantity}
            onChange={(v) => setQuantity(Math.max(1, Math.min(100, Number(v) || 1)))}
          />
        </div>
        <div>
          <FieldLabel>MAC prefix</FieldLabel>
          <TextInput value={prefix} onChange={setPrefix} mono />
        </div>
        <SelectField
          label="Separator"
          value={separator}
          onChange={setSeparator}
          options={[
            { label: "Colon (:)", value: ":" },
            { label: "Dash (-)", value: "-" },
            { label: "Dot (.)", value: "." },
            { label: "None", value: "none" },
          ]}
        />
        <SelectField
          label="Case"
          value={uppercase}
          onChange={setUppercase}
          options={[
            { label: "Uppercase", value: "upper" },
            { label: "Lowercase", value: "lower" },
          ]}
        />
      </div>

      <div className="mt-5">
        <TextareaCopyable value={output} label="Generated MAC addresses" rows={6} />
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

export function Ipv6UlaGeneratorTool() {
  const [macAddress, setMacAddress] = useState("20:37:06:12:34:56");

  const calculated = useMemo(() => {
    const clean = macAddress.trim();
    if (!/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(clean)) {
      return [];
    }
    const timestamp = Date.now();
    const hex40bit = CryptoJS.SHA1(`${timestamp}${clean}`)
      .toString(CryptoJS.enc.Hex)
      .substring(30);
    const ula = `fd${hex40bit.substring(0, 2)}:${hex40bit.substring(2, 6)}:${hex40bit.substring(6, 10)}`;
    return [
      { label: "IPv6 ULA", value: `${ula}::/48` },
      { label: "First routable block", value: `${ula}:0::/64` },
      { label: "Last routable block", value: `${ula}:ffff::/64` },
    ];
  }, [macAddress]);

  return (
    <ToolCard>
      <FieldLabel>MAC address</FieldLabel>
      <TextInput value={macAddress} onChange={setMacAddress} mono />
      {calculated.length === 0 ? (
        <div className="mt-3">
          <ErrorBanner message="Invalid MAC address format (expected XX:XX:XX:XX:XX:XX)" />
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {calculated.map((c) => (
            <InputCopyable key={c.label} label={c.label} value={c.value} />
          ))}
        </div>
      )}
    </ToolCard>
  );
}
