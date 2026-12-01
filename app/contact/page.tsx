import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { MeadowFooter } from "@/components/landing/MeadowFooter";
import { CopyButton } from "@/components/tools/ToolUI";

export const metadata = {
  title: "Contact",
  description:
    "Contact Praneeth Reddy Illuru — creator and maintainer of KovaTools.",
};

export default function ContactPage() {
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
          Contact
        </h1>
        <p className="mt-3 text-base leading-[1.6] text-[#666662]">
          Made by{" "}
          <strong className="font-medium text-[#141413]">
            Praneeth Reddy Illuru
          </strong>
          . Have feedback, a bug report, or a new developer tool idea? Reach out
          directly below.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E0] bg-white p-6">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#2F95C6]/25 bg-[#E2F2F9] text-[#164F6B]">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-[17px] font-medium text-[#141413]">
                Email
              </h2>
              <p className="mt-1 font-mono text-sm text-[#666662]">
                praneethilluru@gmail.com
              </p>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href="mailto:praneethilluru@gmail.com"
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#262522] px-4 text-xs font-medium text-white hover:bg-[#3A3833]"
              >
                Send email
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <CopyButton value="praneethilluru@gmail.com" label="Copy email" />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E0] bg-white p-6">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#40AA4A]/25 bg-[#E6F3E7] text-[#205525]">
                <ArrowUpRight className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-[17px] font-medium text-[#141413]">
                GitHub Repository
              </h2>
              <p className="mt-1 font-mono text-xs text-[#666662]">
                github.com/praneethilluru/KovaTools
              </p>
            </div>
            <div className="mt-5">
              <a
                href="https://github.com/praneethilluru/KovaTools"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-white px-4 text-xs font-medium text-[#141413] hover:bg-[#F1F1EE]"
              >
                Open GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <MeadowFooter />
    </div>
  );
}
