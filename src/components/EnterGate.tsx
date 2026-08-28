"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ShinyPill from "@/components/originkit/shiny-pill";
import IsometricButton from "@/components/originkit/keycap-button";

type EnterGateProps = {
  /**
   * Fires first, synchronously, inside the click handler — this is the
   * literal user gesture that starts video + audio. Must happen before
   * anything else in this function, not after the visual transition.
   */
  onActivate: () => void;
  /** Fires partway through the exit — mount the main page underneath. */
  onReveal: () => void;
  /** Fires when the gate's own exit is fully finished — safe to unmount. */
  onExitComplete: () => void;
};

/*
  The threshold. No environment, no motion in the frame itself — the video
  and audio live on the other side of ENTER, not here. This screen has
  exactly one job: say SUMAN.FX, invite the visitor in, get out of the way.
*/
export default function EnterGate({
  onActivate,
  onReveal,
  onExitComplete,
}: EnterGateProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const activatedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-enter]",
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power3.out",
            delay: 0.15,
          },
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-enter]", { opacity: 1, y: 0 });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  function handleActivate() {
    if (activatedRef.current) return;
    activatedRef.current = true;

    // Fading opacity to 0 does NOT disable pointer-events — this fixed,
    // full-viewport, z-50 root would otherwise keep swallowing every click
    // on the page (including the main experience's own controls) for the
    // whole fade-out, invisible but still fully interactive. Turning off
    // pointer-events the instant the exit begins, rather than waiting for
    // the animation or the eventual unmount, closes that window entirely.
    if (rootRef.current) {
      rootRef.current.style.pointerEvents = "none";
    }

    // Must be the first thing that happens: this click IS the user gesture
    // that unlocks audio playback. Everything else can follow after.
    onActivate();

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduced) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: "power1.out",
        onComplete: () => {
          onReveal();
          onExitComplete();
        },
      });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power2.in" } });

    // The mark and the control step back together — a single physical
    // response to being activated, not separate fades.
    tl.to(contentRef.current, {
      opacity: 0,
      y: -8,
      scale: 0.97,
      duration: 0.3,
    })
      .to(
        rootRef.current,
        { opacity: 0, duration: 0.55, ease: "power2.inOut" },
        "-=0.05",
      )
      .add(onReveal, "-=0.35")
      .add(onExitComplete);
  }

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 flex h-dvh w-full items-center justify-center bg-ink"
    >
      {/* Almost still. No environment, no drift — just enough tonal
          variation to keep the centre from feeling flat. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(42% 34% at 50% 50%, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0) 70%)",
          }}
        />
        <div className="grain absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center"
      >
        {/*
          The wordmark as a signature — the OriginKit Shiny Pill component
          (src/components/originkit/shiny-pill.tsx, vendored byte-for-byte,
          never edited), re-themed entirely through its own props rather
          than by touching its source. An identity mark, not a link: no
          `link` prop.

          textColor is `--fg-muted`, not `--fg`: the sweep is a genuine CSS
          mask-position animation (verified in rendered HTML, keyframes
          present, correctly formed) — it was never broken. But `--fg`
          (#E6E8EA) and the white shine (#FFFFFF) are a 1.2:1 luminance
          ratio with no hue difference — perceptually almost the same
          color, so the sweep was real but invisible. `--fg-muted`
          (#A8AEB6) against white is 2.24:1 with real luminance separation
          — nearly double the OriginKit demo's own white/green ratio — while
          staying legible at rest (9:1 against --ink, already this
          project's own AA standard for secondary text elsewhere).
        */}
        <h1 data-enter className="leading-none">
          <ShinyPill
            text="SUMAN.FX"
            textColor="var(--fg-muted)"
            shineColor="#EE2EFF"
            speed={3}
            font={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "clamp(2.75rem, 9.5vw, 4.75rem)",
              letterSpacing: "-0.02em",
              lineHeight: "1",
            }}
          />
        </h1>

        {/*
          The ENTER control — the OriginKit Keycap Button component
          (src/components/originkit/keycap-button.tsx, vendored byte-for-
          byte, never edited), re-themed through props only.

          Two integration notes, neither of which required touching the
          vendored file:

          1. The component has NO onClick prop — only internal
             onPointerEnter/Leave/Down/Up for its own hover/press glide
             animation. Its real hit target is a native <button> with no
             `link` prop given, so a click still fires and bubbles
             normally; this wrapping div just catches that bubbled click
             and calls the exact same handleActivate used before. Pointer
             events (the component's own) and the click event (this
             wrapper's) are different event types, so neither interferes
             with the other.
          2. Its colour props are parsed in JAVASCRIPT (it precomputes
             gradients/mixes), not read live via CSS — a bare var(--token)
             string can't be resolved that way and silently falls back to
             black. Colours below are this project's own token values,
             passed as literal hex.

          prism.color is this project's own neutral --fg-muted gray rather
          than the stock saturated purple: the component's glow shifts hue
          ±40° from whatever base color it's given, and a low-saturation
          gray makes that shift imperceptible — the built-in "rainbow"
          effect neutralizes itself without touching the component's logic.
          focus-within (not a rewrite of the vendored Hit target) restores
          a visible keyboard-focus ring around the whole assembly.
        */}
        <div
          data-enter
          onClick={handleActivate}
          className="mt-16 inline-flex cursor-pointer rounded-[20px] focus-within:outline-none focus-within:ring-1 focus-within:ring-accent/50 focus-within:ring-offset-2 focus-within:ring-offset-ink md:mt-20"
        >
          <IsometricButton
            label="ENTER"
            padding="19px 38px 19px 38px"
            rounded={20}
            colors={{
              fill: "#0A0D11",
              textColor: "#A8AEB6",
              hoverTextColor: "#E6E8EA",
            }}
            prism={{
              color: "#A8AEB6",
              intensity: 60,
            }}
            icon={{
              // addIcon stays false — no icon renders — but the component
              // always computes --iso-icon regardless, so this closes off
              // the default purple (#A05CFF) rather than leaving it inert
              // in the DOM for a later `addIcon` flip to inherit by surprise.
              color: "#A8AEB6",
              hoverColor: "#E6E8EA",
            }}
            font={{
              fontFamily: "var(--font-mono)",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
            }}
          />
        </div>
      </div>
    </div>
  );
}
