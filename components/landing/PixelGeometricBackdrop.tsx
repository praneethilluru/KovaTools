"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Minimalist Google Pixel–inspired geometric pastel backdrop:
 * clean flat circles, quarter-arcs, and rounded pills on warm alabaster (#F7F7F5).
 */
export function PixelGeometricBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left soft sky quarter-circle + warm amber dot */}
      <motion.svg
        viewBox="0 0 320 320"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-20 top-10 h-64 w-64 opacity-70 sm:h-80 sm:w-80"
        fill="none"
      >
        <path d="M0 0H240C240 132.548 132.548 240 0 240V0Z" fill="#DCEFF9" />
        <circle cx="215" cy="215" r="34" fill="#FBE8B6" />
      </motion.svg>

      {/* Top-right sage pill & soft lavender circle */}
      <motion.svg
        viewBox="0 0 340 340"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 top-14 h-72 w-72 opacity-70 sm:h-96 sm:w-96"
        fill="none"
      >
        <circle cx="230" cy="110" r="96" fill="#E3E4F5" />
        <rect
          x="105"
          y="165"
          width="175"
          height="78"
          rx="39"
          transform="rotate(-18 105 165)"
          fill="#D7EED9"
        />
        <circle cx="105" cy="108" r="20" fill="#FCDAC0" />
      </motion.svg>

      {/* Mid-left warm peach arch & mint circle */}
      <motion.svg
        viewBox="0 0 280 280"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-24 top-[44%] hidden h-72 w-72 opacity-65 md:block"
        fill="none"
      >
        <circle cx="115" cy="140" r="88" fill="#FDE6CE" />
        <rect x="135" y="160" width="96" height="48" rx="24" fill="#D5ECF8" />
        <circle cx="185" cy="90" r="24" fill="#D7EED9" />
      </motion.svg>

      {/* Mid-right soft sky circle & butter capsule */}
      <motion.svg
        viewBox="0 0 300 300"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-24 top-[54%] hidden h-72 w-72 opacity-65 md:block"
        fill="none"
      >
        <path
          d="M300 60C200.589 60 120 140.589 120 240H300V60Z"
          fill="#DCEFF9"
        />
        <rect
          x="76"
          y="112"
          width="124"
          height="54"
          rx="27"
          transform="rotate(24 76 112)"
          fill="#FBE8B6"
        />
        <circle cx="110" cy="222" r="22" fill="#E3E4F5" />
      </motion.svg>
    </div>
  );
}
