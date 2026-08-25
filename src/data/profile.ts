/*
  All personal content lives here so the composition never has to be edited
  to change what it says.
*/

export const profile = {
  /** Channel mark, top-left. */
  channel: "SUMAN.FX",
  name: "suman",
  handle: "@suman.fx",
  /** PLACEHOLDER — Suman's line to write. */
  status: "Building things after midnight.",
  /** Drop a file at /public/media/avatar.jpg and set the path here. */
  avatar: null as string | null,
};

/*
  Media is declared, not yet supplied. `Scene` renders the video when
  `backgroundVideo` is set and falls back to the CSS environment otherwise —
  no redesign needed when the real footage arrives.
*/
export const media = {
  /** e.g. "/media/background.mp4" */
  backgroundVideo: null as string | null,
  /** First-paint still, e.g. "/media/poster.jpg" */
  poster: null as string | null,
  /** Audio is visual-only this pass. The slot exists; the system does not. */
  track: {
    title: null as string | null,
    artist: null as string | null,
  },
};

export type ChannelId =
  | "github"
  | "instagram"
  | "gmail"
  | "discord"
  | "linkedin";
export type DestinationId = "stellar-echoes" | "coffee";

export type LinkItem<T extends string> = {
  id: T;
  label: string;
  href: string;
};

/** Places to find me — rendered as device controls, not list rows. */
export const channels: LinkItem<ChannelId>[] = [
  { id: "github", label: "GitHub", href: "#" },
  { id: "instagram", label: "Instagram", href: "#" },
  { id: "gmail", label: "Gmail", href: "#" },
  { id: "discord", label: "Discord", href: "#" },
  { id: "linkedin", label: "LinkedIn", href: "#" },
];

/** Things I made, and the thing that supports the making. */
export const destinations: LinkItem<DestinationId>[] = [
  { id: "stellar-echoes", label: "Stellar Echoes", href: "#" },
  { id: "coffee", label: "Buy me a coffee", href: "#" },
];
