"use client";

import React from "react";
import { motion } from "framer-motion";
import { Command, ShieldCheck, Sparkles, WifiOff } from "lucide-react";

const GUARANTEES = [
  {
    icon: ShieldCheck,
    title: "Zero server uploads",
    description:
      "Every hash, JWT, and JSON payload stays strictly in browser memory.",
    tone: "bg-[#E6F3E7] text-[#205525] border-[#40AA4A]/20",
  },
  {
    icon: Command,
    title: "Instant keyboard navigation",
    description:
      "Hit ⌘K anywhere to jump straight to any converter or generator.",
    tone: "bg-[#E2F2F9] text-[#164F6B] border-[#2F95C6]/20",
  },
  {
    icon: WifiOff,
    title: "Works offline",
    description:
      "Lightweight client-side bundle ready even without an internet connection.",
    tone: "bg-[#FCF1D8] text-[#A04A08] border-[#D97706]/20",
  },
  {
    icon: Sparkles,
    title: "Free & open utilities",
    description:
      "No paywalls, no sign-up walls, and zero telemetry on your inputs.",
    tone: "bg-[#E2E3F1] text-[#2E2D4D] border-[#6366F1]/20",
  },
];

export function GuaranteeStrip() {
  return (
    <section
      id="privacy"
      className="border-t border-[#E5E5E0] bg-[#F7F7F5]/65 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1300px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[560px]"
        >
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#666662]">
            Privacy &amp; Speed
          </p>
          <h2 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-[#141413] sm:text-[44px]">
            100% client-side by design
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-[20px] border border-[#E5E5E0] bg-white p-6 transition-shadow duration-300 hover:border-[#141413]/20 hover:shadow-[0_18px_40px_-20px_rgba(20,20,19,0.12)]"
              >
                <div>
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.tone}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-[17px] font-medium tracking-[-0.015em] text-[#141413]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#666662]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
