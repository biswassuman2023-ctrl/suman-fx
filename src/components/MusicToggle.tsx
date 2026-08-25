"use client";

import { useCallback, useState, type RefObject } from "react";
import { SpeakerIcon } from "@/components/icons";

type MusicToggleProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
};

/*
  Mutes/unmutes the SAME synchronized media element the background video
  plays from — never a second audio element, never a pause or restart.
  See MASTER.md § Media environment for why there is only ever one clock.

  A precision interface control, not a generic icon button: a moderately
  rounded geometric box (not a pill, not a sharp square) with a genuinely
  visible border, sized to be immediately discoverable. Same glass family
  as the top-left badge and the enter screen's control (ink-raised +
  border + backdrop blur), with a restrained neutral-white hover glow
  rather than a colored one — light catching the glass, not a UI accent.
*/
export default function MusicToggle({ videoRef }: MusicToggleProps) {
  const [muted, setMuted] = useState(false);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }, [videoRef]);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? "Unmute music" : "Mute music"}
      aria-pressed={muted}
      className="group pointer-events-auto relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border-2 border-white/20 bg-ink-raised/55 text-muted shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_10px_24px_-12px_rgba(0,0,0,0.75)] backdrop-blur-[10px] transition-all duration-200 hover:-translate-y-px hover:scale-[1.03] hover:border-white/35 hover:bg-ink-raised/75 hover:text-fg hover:shadow-[0_0_26px_-4px_rgba(230,232,234,0.32),inset_0_1px_0_0_rgba(255,255,255,0.14)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.95] sm:h-12 sm:w-12"
    >
      <SpeakerIcon muted={muted} className="h-6 w-6" />
    </button>
  );
}
