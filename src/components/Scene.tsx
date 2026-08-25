"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { media } from "@/data/profile";

/*
  The environment. When `media.backgroundVideo` is set this renders the real
  footage; until then it renders a stand-in built to behave OPTICALLY like
  graded night footage — moving light pools, luminance falloff, grain — so
  foreground contrast and composition can be judged honestly now.

  Layer order matters (MASTER.md): media -> grade -> light -> haze -> vignette -> grain.
*/
export default function Scene() {
  const rootRef = useRef<HTMLDivElement>(null);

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
          className="absolute inset-0 h-full w-full object-cover"
          src={media.backgroundVideo}
          poster={media.poster ?? undefined}
          autoPlay
          muted
          loop
          playsInline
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
        className="absolute inset-0 bg-ink/35 mix-blend-multiply"
        aria-hidden
      />

      {/* Vignette — luminance falls off toward the frame edge. */}
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(118% 88% at 50% 45%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.55) 78%, rgba(0,0,0,0.78) 100%)",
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
