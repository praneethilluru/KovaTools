import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { MeadowFooter } from "@/components/landing/MeadowFooter";

export const metadata = {
  title: "About",
  description:
    "About KovaTools — built and maintained by Praneeth Reddy Illuru as a 100% client-side developer utility suite.",
};

export default function AboutPage() {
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
          About KovaTools
        </h1>

        <div className="mt-8 space-y-6 text-[16px] leading-[1.7] text-[#666662]">
          <p>
            <strong className="font-medium text-[#141413]">KovaTools</strong> is
            a fast, privacy-first suite of 86+ everyday developer utilities
            made by{" "}
            <strong className="font-medium text-[#141413]">
              Praneeth Reddy Illuru
            </strong>
            . It brings together token decoders, data format converters,
            cryptographic hash generators, network subnet calculators, and text
            transformers into a calm, ad-free workspace.
          </p>

          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6">
            <div className="flex items-center gap-2.5 text-[#141413]">
              <ShieldCheck className="h-5 w-5 text-[#40AA4A]" />
              <h2 className="text-[17px] font-medium">
                100% Client-Side Execution
              </h2>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#666662]">
              Every calculation, hash, encryption routine, JWT decode, and
              format transformation runs strictly inside your browser&apos;s
              local memory. KovaTools never transmits your inputs, secrets, or
              payloads to any external server.
            </p>
          </div>

          <h2 className="pt-2 text-[22px] font-medium tracking-[-0.02em] text-[#141413]">
            Technology Stack
          </h2>
          <p>
            Built with Next.js (App Router, TypeScript), Tailwind CSS, Framer
            Motion, and Lucide React, paired with proven open-source client-side
            libraries for YAML, TOML, XML, SQL, JWT, Bcrypt, RSA, and CIDR
            subnet calculations.
          </p>

          <div id="contact" className="pt-2">
            <h2 className="text-[22px] font-medium tracking-[-0.02em] text-[#141413]">
              Contact &amp; Contributions
            </h2>
            <p className="mt-2">
              Made by{" "}
              <strong className="text-[#141413]">Praneeth Reddy Illuru</strong>.
              Reach out at{" "}
              <a
                href="mailto:praneethilluru@gmail.com"
                className="font-medium text-[#141413] underline"
              >
                praneethilluru@gmail.com
              </a>{" "}
              or explore the source on{" "}
              <a
                href="https://github.com/praneethilluru/KovaTools"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141413] underline"
              >
                GitHub
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex h-10 items-center rounded-full bg-[#262522] px-5 text-sm font-medium text-white hover:bg-[#3A3833]"
              >
                Open All 86 Tools
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center rounded-full border border-[#E5E5E0] bg-white px-5 text-sm font-medium text-[#141413] hover:bg-[#F1F1EE]"
              >
                Contact Page
              </Link>
              <Link
                href="/privacy"
                className="inline-flex h-10 items-center rounded-full border border-[#E5E5E0] bg-white px-5 text-sm font-medium text-[#141413] hover:bg-[#F1F1EE]"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </main>
      <MeadowFooter />
    </div>
  );
}
