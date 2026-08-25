"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type EnterGateProps = {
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
export default function EnterGate({ onReveal, onExitComplete }: EnterGateProps) {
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
          The wordmark as a signature: SUMAN carries the weight and tight
          tracking of the identity; .FX sits smaller, lighter, looser —
          the same bold/dim, tight/wide contrast the main page's own badge
          already uses, just given room to be the whole screen instead of
          a corner mark.
        */}
        <h1 data-enter className="font-display leading-none text-fg">
          <span className="text-[2.75rem] font-bold tracking-[-0.02em] sm:text-[3.5rem] md:text-[4.25rem]">
            SUMAN
          </span>
          <span className="text-[1.375rem] font-medium tracking-[0.05em] text-muted sm:text-[1.625rem] md:text-[1.875rem]">
            .FX
          </span>
        </h1>

        {/*
          Small precision hardware, not a SaaS button: the same glass
          material the top-left badge already uses (ink-raised + hairline
          border + backdrop blur), scaled up for a control that has to
          carry the whole screen's one interaction instead of a corner mark.
        */}
        <button
          type="button"
          data-enter
          onClick={handleActivate}
          className="group relative mt-9 inline-flex h-12 min-w-[132px] items-center justify-center rounded-md border border-hair bg-ink-raised/45 px-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_14px_30px_-18px_rgba(0,0,0,0.8)] backdrop-blur-[10px] transition-all duration-200 hover:-translate-y-px hover:border-white/20 hover:bg-ink-raised/75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:translate-y-0 active:scale-[0.97] active:bg-ink-raised/60 md:mt-11"
        >
          <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-muted transition-colors duration-200 group-hover:text-fg group-focus-visible:text-fg">
            Enter
          </span>
        </button>
      </div>
    </div>
  );
}
