"use client";

import { useRef, useState } from "react";
import Experience from "@/components/Experience";
import EnterGate from "@/components/EnterGate";
import Scene from "@/components/Scene";
import { media } from "@/data/profile";

/*
  EntryExperience -> EnterGate -> Experience, with Scene lifted up here so
  the real <video> element exists BEFORE the click, not after.

  Why: audio can only start from a .play() call made directly inside the
  gesture's own event handler — browsers won't reliably honor a play() that
  arrives after a React state update and remount. Since Experience previously
  only mounted once the gate revealed it, the media element wouldn't exist
  yet at click time. Scene now mounts once, here, for the whole session — in
  the exact same fixed position it always rendered in, so nothing about the
  approved composition looks different once revealed. Experience no longer
  renders its own Scene (would be a second, duplicate video element); its
  root background color moved down to Scene's own base fill for the same
  reason. Both are the only two lines touched in Experience.tsx.

  Single media element, not video+audio: background.mp4 already contains
  its own audio track (see MASTER.md § Media environment), so there is only
  ever one HTMLMediaElement and one playback clock — the two-clock
  video+audio drift this replaced cannot happen here by construction.

  Two flags, not one, because "reveal" and "fully gone" are different
  moments: Experience must mount partway through the gate's own exit (for
  the brief overlap that removes the seam), while the gate itself stays in
  the DOM until its exit animation actually finishes.

  `videoRef` is also passed down to Experience, which forwards it to
  MusicToggle — the same ref, so mute/unmute touches the one real media
  element directly rather than a second copy of the state.
*/
export default function EntryExperience() {
  const [entered, setEntered] = useState(false);
  const [showGate, setShowGate] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  function startMedia() {
    const video = videoRef.current;
    if (!video) return;

    video.volume = media.treatment.volume;

    // Fire-and-forget with a catch, not awaited: a rejected play() promise
    // (autoplay policy quirks, a codec the browser dislikes, etc.) must
    // never block or crash the transition — the visitor still gets in.
    video.play().catch((err: unknown) => {
      console.warn("suman-fx: background video could not start.", err);
    });
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-ink">
      <Scene videoRef={videoRef} />
      {entered && <Experience videoRef={videoRef} />}
      {showGate && (
        <EnterGate
          onActivate={startMedia}
          onReveal={() => setEntered(true)}
          onExitComplete={() => setShowGate(false)}
        />
      )}
    </div>
  );
}
