/*
  All personal content lives here so the composition never has to be edited
  to change what it says.
*/

export const profile = {
  /** Channel mark, top-left. */
  channel: "SUMAN.FX",
  name: "Suman Biswas",
  handle: "@suman_x99",
  status: "Making things worth finding.",
  avatar: "/media/hero-photo.jpg" as string | null,
};

/*
  `Scene` renders the real video when this is set and falls back to the CSS
  stand-in environment otherwise — swap the file and reset this path, no
  other code changes needed.

  There is no separate audio path here on purpose: background.mp4 already
  contains its own muxed audio track. Two independent media elements never
  share a playback clock, so a video+audio pair drifts a little further out
  of sync on every loop — see MASTER.md § Media environment. If the footage
  is ever replaced with a silent file, the fix is to mux the soundtrack into
  the new file before dropping it in here, not to reintroduce a second
  element.
*/
export const media = {
  backgroundVideo: "/media/background%202.mp4" as string | null,
  /** First-paint still, e.g. "/media/poster.jpg" */
  poster: null as string | null,
  /**
   * Visual-only for now — Transport still reads "no signal" until this is
   * wired up as part of the future music-UI pass. Do not fabricate values.
   */
  track: {
    title: null as string | null,
    artist: null as string | null,
  },
  /*
    Video treatment — the ONLY place these knobs live. Tune here, nothing
    else, to change how the footage reads under the UI.
  */
  treatment: {
    /**
     * Scale multiplier on the video itself, centered. `object-fit: cover`
     * already crops to fill the viewport, but a hair of unwanted content
     * right at the source frame's edge (e.g. a burned-in subtitle at the
     * bottom) can still peek through right at the crop line. Nudging this
     * above 1 pushes the whole frame outward from center so that edge is
     * fully outside the visible area instead of half-cropped. 1 = untouched.
     */
    scale: 1.01,
    /** Flat dark grade over the video, 0–1. */
    overlayOpacity: 0.35,
    /** Darkness at the frame edge, 0–1 (edge is this + ~0.23, capped at 1). */
    vignetteStrength: 0.55,
    /** CSS filter brightness() multiplier. 1 = untouched. */
    brightness: 0.9,
    /** CSS filter contrast() multiplier. 1 = untouched. */
    contrast: 1.05,
    /** CSS filter saturate() multiplier. 1 = untouched, <1 = desaturated. */
    saturation: 0.85,
    /** Initial volume of the video's own audio track, 0–1. */
    volume: 0.6,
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
  { id: "github", label: "GitHub", href: "https://github.com/biswassuman2023-ctrl" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/suman_x99/" },
  { id: "gmail", label: "Gmail", href: "mailto:biswassuman202675@gmail.com" },
  { id: "discord", label: "Discord", href: "https://discord.gg/px3DZf5ss" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/suman-biswas-5a20963b7/" },
];

/** Things I made, and the thing that supports the making. */
export const destinations: LinkItem<DestinationId>[] = [
  { id: "stellar-echoes", label: "Stellar Echoes", href: "https://stellar-echoes-main.onrender.com/" },
  { id: "coffee", label: "Buy me a coffee", href: "https://buymeacoffee.com/sumanbiswas" },
];
