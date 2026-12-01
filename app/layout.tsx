import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppShellProvider } from "@/components/shared/AppShellProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KovaTools — Every developer utility, fast and local",
    template: "%s · KovaTools",
  },
  description:
    "KovaTools is an all-in-one, 100% client-side developer utility suite with 86+ tools for encoding, formatting, hashing, parsing, and networking. Made by Praneeth Reddy Illuru.",
  keywords: [
    "KovaTools",
    "developer tools",
    "JWT parser",
    "JSON formatter",
    "UUID generator",
    "regex tester",
    "client-side utilities",
  ],
  authors: [{ name: "Praneeth Reddy Illuru" }],
  creator: "Praneeth Reddy Illuru",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "KovaTools — Every developer utility, fast and local",
    description:
      "85+ essential tools for formatting, encoding, hashing, debugging, and generating—running 100% client-side in your browser with zero tracking.",
    type: "website",
    siteName: "KovaTools",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#F7F7F5] text-[#141413] font-sans antialiased">
        <AppShellProvider>{children}</AppShellProvider>
      </body>
    </html>
  );
}
