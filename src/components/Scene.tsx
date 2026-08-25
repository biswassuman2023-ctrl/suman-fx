"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { media } from "@/data/profile";

type SceneProps = {
  /** Forwarded so the ENTER gesture can call .play() directly. */
  videoRef?: RefObject<HTMLVideoElement | null>;
};

/*
  The environment. Renders the real video when `media.backgroundVideo` is
  set; falls back to a CSS stand-in otherwise so foreground contrast and
  composition can still be judged without footage.

  `background.mp4` is a muxed source — it already contains its own audio
  track (confirmed by inspecting the file's box structure: a `soun`/`mp4a`
  track alongside the `vide`/`avc1` one). There is deliberately no separate
  `<audio>` element here anymore: two independent HTMLMediaElements never
  share a clock, so a `<video loop>` + `<audio loop>` pair drifts a little
  more on every loop. One element with its own embedded audio track has
  exactly one internal decode clock — video and audio cannot drift from
  each other because they're the same stream.

  The video is deliberately NOT muted for this reason (its audio is now the
  soundtrack). It carries no `autoPlay` — playback starts only via an
  explicit .play() call from the ENTER gesture (EntryExperience), which is
  the only way browsers reliably allow audio to begin at all.

  Layer order matters (MASTER.md): media -> grade -> vignette -> grain.
*/
export default function Scene({ videoRef }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const { scale, overlayOpacity, vignetteStrength, brightness, contrast, saturation } =
    media.treatment;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const pools = gsap.utils.toArray<HTMLElement>("[data-pool]", root);

        // Very slow, non-repeating-feeling drift. The scene breathes; it never
        // performs. Each pool runs its own loop so they never sync up.
        const tweens = pools.map((pool, i) =>
          gsap.to(pool, {
            xPercent: i % 2 === 0 ? 6 : -7,
            yPercent: i % 2 === 0 ? -5 : 4,
            scale: 1.12,
            duration: 26 + i * 9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }),
        );

        return () => tweens.forEach((t) => t.kill());
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden bg-ink">
      {media.backgroundVideo ? (
        <video
          ref={videoRef}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{
            filter: `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`,
            transform: `scale(${scale})`,
          }}
          src={media.backgroundVideo}
          poster={media.poster ?? undefined}
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
      ) : (
        /* Stand-in environment — replaced wholesale by the video above. */
        <div className="absolute inset-0" aria-hidden>
          <div
            data-pool
            className="absolute left-[-10%] top-[-15%] h-[85vh] w-[85vh] rounded-full opacity-70 blur-[80px]"
            style={{
              background:
                "radial-gradient(circle, rgba(120,138,158,0.16) 0%, rgba(90,105,122,0.06) 45%, rgba(5,7,10,0) 70%)",
            }}
          />
          <div
            data-pool
            className="absolute right-[-20%] top-[10%] h-[70vh] w-[70vh] rounded-full opacity-60 blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, rgba(148,160,175,0.13) 0%, rgba(80,92,108,0.05) 50%, rgba(5,7,10,0) 72%)",
            }}
          />
          <div
            data-pool
            className="absolute bottom-[-25%] left-[25%] h-[60vh] w-[95vh] rounded-full opacity-50 blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(224,164,88,0.07) 0%, rgba(120,100,80,0.03) 45%, rgba(5,7,10,0) 70%)",
            }}
          />
          {/* Horizon haze — gives the frame a floor and a sense of depth. */}
          <div
            className="absolute inset-x-0 bottom-0 h-[45%]"
            style={{
              background:
                "linear-gradient(to top, rgba(14,18,24,0.85) 0%, rgba(10,13,17,0.35) 45%, rgba(5,7,10,0) 100%)",
            }}
          />
        </div>
      )}

      {/* Grade — unifies whatever is underneath toward the palette. */}
      <div
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        style={{ backgroundColor: `rgba(5,7,10,${overlayOpacity})` }}
        aria-hidden
      />

      {/* Vignette — luminance falls off toward the frame edge. */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background: `radial-gradient(118% 88% at 50% 45%, rgba(0,0,0,0) 38%, rgba(0,0,0,${vignetteStrength}) 78%, rgba(0,0,0,${Math.min(vignetteStrength + 0.23, 1)}) 100%)`,
        }}
      />

      {/* Grain sits above everything, including the UI's backdrop. */}
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.055] mix-blend-overlay"
        aria-hidden
      />
    </div>
  );
}
