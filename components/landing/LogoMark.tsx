import React from "react";

interface LogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Bespoke geometric KovaTools emblem — dark precision tile with sculpted "K"
 * and signature sky-blue facet.
 */
export function LogoMark({ className = "", size = 26 }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="30" height="30" rx="8.5" fill="#1F1E1C" />
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="8"
        stroke="white"
        strokeOpacity="0.1"
      />
      {/* Left vertical stem */}
      <rect x="8.5" y="7.5" width="3.5" height="17" rx="1.75" fill="#FFFFFF" />
      {/* Upper diagonal arm (sky-blue brand facet) */}
      <path
        d="M14.2 15.2L21.3 8.1C21.95 7.45 23 7.91 23 8.83V10.6C23 11.13 22.79 11.64 22.41 12.01L16.6 17.8L14.2 15.2Z"
        fill="#6CBEE4"
      />
      {/* Lower diagonal leg */}
      <path
        d="M14.1 15.3L22.55 23.15C23.22 23.77 22.78 24.9 21.87 24.9H19.65C19.12 24.9 18.61 24.69 18.23 24.31L12.6 18.7L14.1 15.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
