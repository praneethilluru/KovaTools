"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import { evaluate } from "mathjs";
import { Pause, Play, Plus, RotateCcw, Trash2 } from "lucide-react";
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
import { formatMs } from "@/lib/tool-services/chronometer/chronometer.service";
import { formatMsDuration } from "@/lib/tool-services/eta-calculator/eta-calculator.service";
import {
  computeAverage,
  computeVariance,
} from "@/lib/tool-services/benchmark-builder/benchmark-builder.models";
import {
  convertCelsiusToKelvin,
  convertDelisleToKelvin,
  convertFahrenheitToKelvin,
  convertKelvinToCelsius,
  convertKelvinToDelisle,
  convertKelvinToFahrenheit,
  convertKelvinToNewton,
  convertKelvinToRankine,
  convertKelvinToReaumur,
  convertKelvinToRomer,
  convertNewtonToKelvin,
  convertRankineToKelvin,
  convertReaumurToKelvin,
  convertRomerToKelvin,
} from "@/lib/tool-services/temperature-converter/temperature-converter.models";

export function QrCodeGeneratorTool() {
  const [text, setText] = useState("https://kovatools.dev");
  const [fg, setFg] = useState("#141413");
  const [bg, setBg] = useState("#FFFFFF");
  const [ecc, setEcc] = useState<"L" | "M" | "Q" | "H">("M");
  const [qrDataUrl, setQrDataUrl] = useState("");

  useEffect(() => {
    QRCode.toDataURL(text || " ", {
      width: 240,
      margin: 2,
      errorCorrectionLevel: ecc,
      color: { dark: fg, light: bg },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [text, fg, bg, ecc]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <ToolCard>
        <div className="space-y-4">
          <div>
            <FieldLabel>Text or URL</FieldLabel>
            <TextArea value={text} onChange={setText} rows={3} />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <FieldLabel>Foreground</FieldLabel>
              <input
                type="color"
                value={fg}
                onChange={(e) => setFg(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-[#E5E5E0] bg-white p-1"
              />
            </div>
            <div>
              <FieldLabel>Background</FieldLabel>
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-[#E5E5E0] bg-white p-1"
              />
            </div>
            <SelectField
              label="Error resistance"
              value={ecc}
              onChange={setEcc}
              options={[
                { label: "Low (L)", value: "L" },
                { label: "Medium (M)", value: "M" },
                { label: "Quartile (Q)", value: "Q" },
                { label: "High (H)", value: "H" },
              ]}
            />
          </div>
        </div>
      </ToolCard>

      <ToolCard title="QR Code Preview">
        <div className="flex flex-col items-center gap-4 py-2">
          {qrDataUrl && (
            <img
              src={qrDataUrl}
              alt="Generated QR code"
              className="h-52 w-52 rounded-2xl border border-[#E5E5E0] bg-white p-2"
            />
          )}
          {qrDataUrl && (
            <a
              href={qrDataUrl}
              download="kovatools-qrcode.png"
              className="inline-flex h-9 items-center rounded-full bg-[#262522] px-5 text-xs font-medium text-white hover:bg-[#3A3833]"
            >
              Download PNG
            </a>
          )}
        </div>
      </ToolCard>
    </div>
  );
}

export function WifiQrCodeGeneratorTool() {
  const [ssid, setSsid] = useState("KovaLab-WiFi");
  const [password, setPassword] = useState("local-first-2026");
  const [encryption, setEncryption] = useState<"WPA" | "WEP" | "nopass">("WPA");
  const [hidden, setHidden] = useState(false);
  const [qrUrl, setQrUrl] = useState("");

  const payload = useMemo(() => {
    const esc = (s: string) => s.replace(/([\\;,:])/g, "\\$1");
    return `WIFI:T:${encryption};S:${esc(ssid)};P:${encryption === "nopass" ? "" : esc(password)};H:${hidden};;`;
  }, [ssid, password, encryption, hidden]);

  useEffect(() => {
    QRCode.toDataURL(payload, { width: 240, margin: 2 })
      .then(setQrUrl)
      .catch(() => setQrUrl(""));
  }, [payload]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <ToolCard>
        <div className="space-y-4">
          <SelectField
            label="Encryption method"
            value={encryption}
            onChange={setEncryption}
            options={[
              { label: "WPA / WPA2", value: "WPA" },
              { label: "WEP", value: "WEP" },
              { label: "No password", value: "nopass" },
            ]}
          />
          <div>
            <FieldLabel>SSID (Network name)</FieldLabel>
            <TextInput value={ssid} onChange={setSsid} />
          </div>
          {encryption !== "nopass" && (
            <div>
              <FieldLabel>Password</FieldLabel>
              <TextInput value={password} onChange={setPassword} />
            </div>
          )}
          <ToggleSwitch label="Hidden SSID" checked={hidden} onChange={setHidden} />
        </div>
      </ToolCard>

      <ToolCard title="WiFi QR Code">
        <div className="flex flex-col items-center gap-4">
          {qrUrl && (
            <img
              src={qrUrl}
              alt="WiFi QR code"
              className="h-52 w-52 rounded-2xl border border-[#E5E5E0] bg-white p-2"
            />
          )}
          {qrUrl && (
            <a
              href={qrUrl}
              download="wifi-qrcode.png"
              className="inline-flex h-9 items-center rounded-full bg-[#262522] px-5 text-xs font-medium text-white hover:bg-[#3A3833]"
            >
              Download PNG
            </a>
          )}
        </div>
      </ToolCard>
    </div>
  );
}

export function SvgPlaceholderGeneratorTool() {
  const [width, setWidth] = useState(600);
  const [height, setHeight] = useState(350);
  const [bg, setBg] = useState("#F1F1EE");
  const [fg, setFg] = useState("#141413");
  const [customText, setCustomText] = useState("");
  const [fontSize, setFontSize] = useState(26);

  const svg = useMemo(() => {
    const label = customText || `${width} × ${height}`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect fill="${bg}" width="${width}" height="${height}"/>
  <text fill="${fg}" font-family="Inter, sans-serif" font-size="${fontSize}" font-weight="600" x="50%" y="50%" text-anchor="middle" dominant-baseline="middle">${label}</text>
</svg>`;
  }, [width, height, bg, fg, customText, fontSize]);

  const base64 = useMemo(() => {
    if (typeof window === "undefined") return "";
    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
  }, [svg]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <ToolCard title="SVG Options">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <FieldLabel>Width (px)</FieldLabel>
            <TextInput type="number" value={width} onChange={(v) => setWidth(Math.max(10, Number(v) || 600))} />
          </div>
          <div>
            <FieldLabel>Height (px)</FieldLabel>
            <TextInput type="number" value={height} onChange={(v) => setHeight(Math.max(10, Number(v) || 350))} />
          </div>
          <div>
            <FieldLabel>Background</FieldLabel>
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-full rounded-xl border border-[#E5E5E0]" />
          </div>
          <div>
            <FieldLabel>Text color</FieldLabel>
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-full rounded-xl border border-[#E5E5E0]" />
          </div>
          <div>
            <FieldLabel>Font size</FieldLabel>
            <TextInput type="number" value={fontSize} onChange={(v) => setFontSize(Number(v) || 24)} />
          </div>
          <div>
            <FieldLabel>Custom text</FieldLabel>
            <TextInput value={customText} onChange={setCustomText} placeholder={`${width} × ${height}`} />
          </div>
        </div>
        <div className="mt-5 space-y-4">
          <TextareaCopyable value={svg} label="SVG Markup" rows={5} downloadFilename="placeholder.svg" />
          <TextareaCopyable value={base64} label="SVG Base64 Data URI" rows={3} />
        </div>
      </ToolCard>

      <ToolCard title="Preview">
        <div className="flex min-h-[260px] items-center justify-center overflow-auto rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4">
          {base64 && <img src={base64} alt="SVG placeholder preview" className="max-w-full rounded-lg shadow-xs" />}
        </div>
      </ToolCard>
    </div>
  );
}

export function CameraRecorderTool() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [recording, setRecording] = useState(false);
  const [captures, setCaptures] = useState<Array<{ type: "image" | "video"; url: string }>>([]);
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [stream]);

  const startCamera = async () => {
    setError("");
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
        await videoRef.current.play();
      }
    } catch {
      setError("Camera permission denied or no camera device available.");
    }
  };

  const takeSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    canvas.getContext("2d")?.drawImage(videoRef.current, 0, 0);
    setCaptures((prev) => [{ type: "image", url: canvas.toDataURL("image/png") }, ...prev]);
  };

  const toggleRecording = () => {
    if (!stream) return;
    if (recording) {
      recorderRef.current?.stop();
      setRecording(false);
    } else {
      const chunks: BlobPart[] = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunks, { type: "video/webm" });
        setCaptures((prev) => [{ type: "video", url: URL.createObjectURL(blob) }, ...prev]);
      };
      rec.start();
      recorderRef.current = rec;
      setRecording(true);
    }
  };

  return (
    <ToolCard>
      <ErrorBanner message={error} />
      <div className="mt-2 flex flex-wrap gap-2">
        {!stream ? (
          <button
            type="button"
            onClick={startCamera}
            className="inline-flex h-10 items-center rounded-full bg-[#262522] px-5 text-xs font-medium text-white hover:bg-[#3A3833]"
          >
            Start webcam
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={takeSnapshot}
              className="inline-flex h-10 items-center rounded-full border border-[#E5E5E0] bg-white px-4 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
            >
              Take screenshot
            </button>
            <button
              type="button"
              onClick={toggleRecording}
              className="inline-flex h-10 items-center rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
            >
              {recording ? "Stop recording" : "Start recording"}
            </button>
          </>
        )}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-[#E5E5E0] bg-[#141413]">
        <video ref={videoRef} muted playsInline className="mx-auto max-h-[340px] w-full object-contain" />
      </div>

      {captures.length > 0 && (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {captures.map((c, idx) => (
            <div key={idx} className="rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] p-3">
              {c.type === "image" ? (
                <img src={c.url} alt="Capture" className="w-full rounded-lg" />
              ) : (
                <video src={c.url} controls className="w-full rounded-lg" />
              )}
              <a
                href={c.url}
                download={c.type === "image" ? `snapshot-${idx}.png` : `recording-${idx}.webm`}
                className="mt-2 inline-block text-xs font-medium text-[#141413] underline"
              >
                Download {c.type}
              </a>
            </div>
          ))}
        </div>
      )}
    </ToolCard>
  );
}

export function MathEvaluatorTool() {
  const [expr, setExpr] = useState("sqrt(144) + cos(0) * 10");

  const result = useMemo(() => {
    try {
      const val = evaluate(expr);
      return val !== undefined ? String(val) : "";
    } catch {
      return "";
    }
  }, [expr]);

  return (
    <ToolCard>
      <div className="space-y-4">
        <div>
          <FieldLabel>Mathematical expression</FieldLabel>
          <TextArea value={expr} onChange={setExpr} rows={3} placeholder="e.g. 2 * (3 + 4) / sqrt(49)" />
        </div>
        <InputCopyable label="Result" value={result || "Invalid expression"} />
      </div>
    </ToolCard>
  );
}

export function EtaCalculatorTool() {
  const [unitCount, setUnitCount] = useState(180);
  const [unitPerSpan, setUnitPerSpan] = useState(3);
  const [spanSeconds, setSpanSeconds] = useState(5);

  const durationMs = useMemo(() => {
    if (unitPerSpan <= 0) return 0;
    return (unitCount / unitPerSpan) * spanSeconds * 1000;
  }, [unitCount, unitPerSpan, spanSeconds]);

  const endTime = useMemo(() => {
    return new Date(Date.now() + durationMs).toLocaleTimeString();
  }, [durationMs]);

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <FieldLabel>Total items remaining</FieldLabel>
          <TextInput type="number" value={unitCount} onChange={(v) => setUnitCount(Number(v) || 0)} />
        </div>
        <div>
          <FieldLabel>Items processed per span</FieldLabel>
          <TextInput type="number" value={unitPerSpan} onChange={(v) => setUnitPerSpan(Number(v) || 1)} />
        </div>
        <div>
          <FieldLabel>Time span (seconds)</FieldLabel>
          <TextInput type="number" value={spanSeconds} onChange={(v) => setSpanSeconds(Number(v) || 1)} />
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <InputCopyable label="Total duration" value={formatMsDuration(durationMs) || "0 seconds"} />
        <InputCopyable label="Estimated completion time" value={endTime} />
      </div>
    </ToolCard>
  );
}

export function PercentageCalculatorTool() {
  const [p1, setP1] = useState(15);
  const [v1, setV1] = useState(240);
  const [num2, setNum2] = useState(45);
  const [den2, setDen2] = useState(180);
  const [from3, setFrom3] = useState(100);
  const [to3, setTo3] = useState(125);

  return (
    <div className="space-y-4">
      <ToolCard title="What is X% of Y?">
        <div className="grid items-end gap-3 sm:grid-cols-3">
          <div>
            <FieldLabel>X (%)</FieldLabel>
            <TextInput type="number" value={p1} onChange={(v) => setP1(Number(v) || 0)} />
          </div>
          <div>
            <FieldLabel>Y</FieldLabel>
            <TextInput type="number" value={v1} onChange={(v) => setV1(Number(v) || 0)} />
          </div>
          <InputCopyable label="Result" value={String(((p1 / 100) * v1).toFixed(2))} />
        </div>
      </ToolCard>

      <ToolCard title="X is what percent of Y?">
        <div className="grid items-end gap-3 sm:grid-cols-3">
          <div>
            <FieldLabel>X</FieldLabel>
            <TextInput type="number" value={num2} onChange={(v) => setNum2(Number(v) || 0)} />
          </div>
          <div>
            <FieldLabel>Y</FieldLabel>
            <TextInput type="number" value={den2} onChange={(v) => setDen2(Number(v) || 1)} />
          </div>
          <InputCopyable
            label="Percentage"
            value={den2 === 0 ? "—" : `${((num2 / den2) * 100).toFixed(2)}%`}
          />
        </div>
      </ToolCard>

      <ToolCard title="Percentage increase / decrease from X to Y">
        <div className="grid items-end gap-3 sm:grid-cols-3">
          <div>
            <FieldLabel>From</FieldLabel>
            <TextInput type="number" value={from3} onChange={(v) => setFrom3(Number(v) || 1)} />
          </div>
          <div>
            <FieldLabel>To</FieldLabel>
            <TextInput type="number" value={to3} onChange={(v) => setTo3(Number(v) || 0)} />
          </div>
          <InputCopyable
            label="Delta"
            value={from3 === 0 ? "—" : `${(((to3 - from3) / from3) * 100).toFixed(2)}%`}
          />
        </div>
      </ToolCard>
    </div>
  );
}

export function ChronometerTool() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      lastTickRef.current = null;
      return;
    }
    lastTickRef.current = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      if (lastTickRef.current !== null) {
        const delta = now - lastTickRef.current;
        lastTickRef.current = now;
        setElapsedMs((prev) => prev + delta);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running]);

  return (
    <ToolCard>
      <div className="py-6 text-center">
        <div className="font-mono text-5xl font-semibold tracking-tight text-[#141413]">
          {formatMs(Math.floor(elapsedMs))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#262522] px-5 text-xs font-medium text-white hover:bg-[#3A3833]"
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            onClick={() => setLaps((prev) => [Math.floor(elapsedMs), ...prev])}
            disabled={elapsedMs === 0}
            className="inline-flex h-10 items-center rounded-full border border-[#E5E5E0] bg-white px-4 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE] disabled:opacity-45"
          >
            Lap
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setElapsedMs(0);
              setLaps([]);
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-4 text-xs font-medium text-[#666662] hover:bg-[#F1F1EE]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {laps.length > 0 && (
        <div className="mt-4 space-y-1.5 border-t border-[#F1F1EE] pt-4">
          {laps.map((lap, i) => (
            <div
              key={i}
              className="flex justify-between rounded-xl bg-[#F7F7F5] px-4 py-2 font-mono text-xs"
            >
              <span className="text-[#666662]">Lap #{laps.length - i}</span>
              <span className="text-[#141413]">{formatMs(lap)}</span>
            </div>
          ))}
        </div>
      )}
    </ToolCard>
  );
}

export function TemperatureConverterTool() {
  const [kelvin, setKelvin] = useState(273.15);

  const scales = [
    { label: "Kelvin (K)", value: kelvin, toK: (v: number) => v, fromK: (k: number) => k },
    { label: "Celsius (°C)", value: convertKelvinToCelsius(kelvin), toK: convertCelsiusToKelvin, fromK: convertKelvinToCelsius },
    { label: "Fahrenheit (°F)", value: convertKelvinToFahrenheit(kelvin), toK: convertFahrenheitToKelvin, fromK: convertKelvinToFahrenheit },
    { label: "Rankine (°R)", value: convertKelvinToRankine(kelvin), toK: convertRankineToKelvin, fromK: convertKelvinToRankine },
    { label: "Delisle (°De)", value: convertKelvinToDelisle(kelvin), toK: convertDelisleToKelvin, fromK: convertKelvinToDelisle },
    { label: "Newton (°N)", value: convertKelvinToNewton(kelvin), toK: convertNewtonToKelvin, fromK: convertKelvinToNewton },
    { label: "Réaumur (°Ré)", value: convertKelvinToReaumur(kelvin), toK: convertReaumurToKelvin, fromK: convertKelvinToReaumur },
    { label: "Rømer (°Rø)", value: convertKelvinToRomer(kelvin), toK: convertRomerToKelvin, fromK: convertKelvinToRomer },
  ];

  return (
    <ToolCard>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {scales.map((s) => (
          <div key={s.label}>
            <FieldLabel>{s.label}</FieldLabel>
            <TextInput
              type="number"
              value={Number(s.value.toFixed(2))}
              onChange={(v) => {
                const n = Number(v);
                if (!Number.isNaN(n)) setKelvin(s.toK(n));
              }}
              mono
            />
          </div>
        ))}
      </div>
    </ToolCard>
  );
}

export function BenchmarkBuilderTool() {
  const [suites, setSuites] = useState([
    { title: "JSON.parse (10k)", values: [4.2, 4.4, 4.1, 4.3] },
    { title: "JSON5.parse (10k)", values: [11.8, 12.1, 11.9, 12.3] },
  ]);
  const [newSuiteName, setNewSuiteName] = useState("");

  return (
    <ToolCard>
      <div className="mb-5 flex flex-wrap gap-2">
        <div className="w-64">
          <TextInput
            value={newSuiteName}
            onChange={setNewSuiteName}
            placeholder="New suite name..."
          />
        </div>
        <button
          type="button"
          onClick={() => {
            if (!newSuiteName.trim()) return;
            setSuites((prev) => [...prev, { title: newSuiteName.trim(), values: [1, 2] }]);
            setNewSuiteName("");
          }}
          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add suite
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {suites.map((suite, idx) => {
          const mean = computeAverage({ data: suite.values });
          const variance = computeVariance({ data: suite.values });
          return (
            <div
              key={idx}
              className="rounded-2xl border border-[#E5E5E0] bg-[#F7F7F5] p-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#141413]">{suite.title}</h3>
                <button
                  type="button"
                  onClick={() => setSuites((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-[#666662] hover:text-[#991B1B]"
                  aria-label="Delete suite"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-2">
                <FieldLabel>Timings (comma separated ms)</FieldLabel>
                <TextInput
                  value={suite.values.join(", ")}
                  onChange={(v) => {
                    const nums = v
                      .split(",")
                      .map((x) => Number(x.trim()))
                      .filter((x) => !Number.isNaN(x));
                    setSuites((prev) =>
                      prev.map((s, i) => (i === idx ? { ...s, values: nums } : s))
                    );
                  }}
                  mono
                />
              </div>
              <div className="mt-3 flex gap-4 font-mono text-xs text-[#141413]">
                <span>Mean: {mean.toFixed(2)} ms</span>
                <span>Variance: {variance.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </ToolCard>
  );
}
