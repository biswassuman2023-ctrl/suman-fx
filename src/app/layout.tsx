import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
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

/*
  Local, single-purpose face — used ONLY for the "Suman Biswas" name on the
  main page (see globals.css § font-travax utility). Not part of the two-face
  system above; a scoped exception, the same way the enter screen briefly
  had its own register.
*/
const travax = localFont({
  src: "../../public/media/Travax.ttf",
  variable: "--font-travax-raw",
  display: "swap",
});

/*
  Local, single-purpose face — used ONLY for the SUMAN.FX badge in the main
  page's top-left corner (see globals.css § font-mansfield utility).
*/
const mansfield = localFont({
  src: "../../public/media/Mansfield Extra Bold.ttf",
  variable: "--font-mansfield-raw",
  display: "swap",
});

/*
  Local, single-purpose face — used ONLY for the bio line under the name on
  the main page (see globals.css § font-jeanoti utility). Only a Regular
  weight file exists for this family (no Bold), so a bolder look here is the
  browser synthesizing bold on top of it, not a true bold cut.
*/
const jeanoti = localFont({
  src: "../../public/media/Jeanoti Regular.ttf",
  variable: "--font-jeanoti-raw",
  display: "swap",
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
      className={`${bricolage.variable} ${geistMono.variable} ${travax.variable} ${mansfield.variable} ${jeanoti.variable} h-full antialiased`}
    >
      {/*
        suppressHydrationWarning is scoped to THIS element's own attributes
        only — it does not suppress hydration mismatches anywhere else in
        the tree, including inside `children`. It's here because browser
        extensions (ColorZilla is the common one) inject an attribute like
        cz-shortcut-listen="true" directly onto <body> before React
        hydrates, which is a real, externally-caused server/client
        mismatch — never a bug in this app — and there's no code-level way
        to prevent an extension from touching the DOM first. This is the
        standard, documented React fix for exactly that situation.
      */}
      <body className="h-full" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
