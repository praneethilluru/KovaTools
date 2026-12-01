import React from "react";
import Link from "next/link";
import { ArrowLeft, Lock, ShieldCheck, WifiOff } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { MeadowFooter } from "@/components/landing/MeadowFooter";

export const metadata = {
  title: "Privacy",
  description:
    "KovaTools Privacy Policy — 100% client-side execution with zero server uploads and zero tracking.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141413]">
      <Navbar />
      <main className="mx-auto max-w-[780px] px-5 py-20 sm:px-8 sm:py-28">
        <Link
          href="/"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-3.5 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#666662]" />
          Back
        </Link>

        <h1 className="mt-6 text-[38px] font-medium leading-[1.1] tracking-[-0.035em] text-[#141413] sm:text-[48px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-base text-[#666662]">
          Built to respect your code, tokens, and secrets by design.
        </p>

        <div className="mt-10 space-y-5">
          <div className="rounded-[20px] border border-[#E5E5E0] bg-white p-6">
            <div className="flex items-center gap-2.5 text-[#141413]">
              <ShieldCheck className="h-5 w-5 text-[#40AA4A]" />
              <h2 className="text-[17px] font-medium">
                100% Client-Side Execution
              </h2>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#666662]">
              Every KovaTools utility—including JWT decoding, cryptographic
              hashing, AES encryption, RSA key generation, JSON/YAML/TOML
              formatting, and subnet calculations—runs strictly inside your
              browser&apos;s local memory. None of your inputs are ever sent to
              any backend server.
            </p>
          </div>

          <div className="rounded-[20px] border border-[#E5E5E0] bg-white p-6">
            <div className="flex items-center gap-2.5 text-[#141413]">
              <Lock className="h-5 w-5 text-[#2F95C6]" />
              <h2 className="text-[17px] font-medium">
                Zero Telemetry &amp; Local Preferences Only
              </h2>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#666662]">
              KovaTools does not embed advertising trackers, session recorders,
              or third-party analytics on your tool inputs. Your starred
              favorite tools are saved only in your browser&apos;s{" "}
              <code className="rounded bg-[#F1F1EE] px-1.5 py-0.5 font-mono text-xs text-[#141413]">
                localStorage
              </code>{" "}
              and never leave your device.
            </p>
          </div>

          <div className="rounded-[20px] border border-[#E5E5E0] bg-white p-6">
            <div className="flex items-center gap-2.5 text-[#141413]">
              <WifiOff className="h-5 w-5 text-[#D97706]" />
              <h2 className="text-[17px] font-medium">
                Open Source Transparency
              </h2>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.65] text-[#666662]">
              Inspect the source code anytime on GitHub at{" "}
              <a
                href="https://github.com/praneethilluru/KovaTools"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141413] underline"
              >
                github.com/praneethilluru/KovaTools
              </a>{" "}
              or reach out to{" "}
              <a
                href="mailto:praneethilluru@gmail.com"
                className="font-medium text-[#141413] underline"
              >
                praneethilluru@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
      <MeadowFooter />
    </div>
  );
}
