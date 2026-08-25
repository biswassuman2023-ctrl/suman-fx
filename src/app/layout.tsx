import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import "./globals.css";

/*
  Two faces, strict non-overlapping roles (MASTER.md):
  Bricolage Grotesque is the human — the name and the status line. A
  grotesque with crafted, slightly irregular letterforms rather than a
  neutral SaaS sans or a borrowed editorial serif — it has character at
  large sizes without tipping into display/novelty territory.
  Geist Mono is the device — every label, handle, timecode and readout.

  The enter screen (EnterGate) uses these same two faces — no separate
  register. It is a quiet prelude to this identity, not another production.
*/
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "suman.fx",
  description: "A personal channel.",
};

export const viewport: Viewport = {
  themeColor: "#05070a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full">{children}</body>
    </html>
  );
}
