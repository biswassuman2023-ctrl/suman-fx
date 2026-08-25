"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import Scene from "@/components/Scene";
import Timecode from "@/components/Timecode";
import Transport from "@/components/Transport";
import { channels, destinations, profile } from "@/data/profile";
import {
  CoffeeIcon,
  DiscordIcon,
  GitHubIcon,
  GmailIcon,
  InstagramIcon,
  LinkedInIcon,
  StellarIcon,
  SumanMark,
} from "@/components/icons";

const channelIcon = {
  github: GitHubIcon,
  instagram: InstagramIcon,
  gmail: GmailIcon,
  discord: DiscordIcon,
  linkedin: LinkedInIcon,
} as const;

const destinationIcon = {
  "stellar-echoes": StellarIcon,
  coffee: CoffeeIcon,
} as const;

export default function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [channelName, channelExt] = profile.channel.split(".");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const pick = (sel: string) =>
      gsap.utils.toArray<HTMLElement>(sel, root);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          reduced: "(prefers-reduced-motion: reduce)",
          full: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { reduced } = context.conditions as { reduced: boolean };

          const chrome = pick("[data-anim='chrome']");
          const identity = pick("[data-anim='identity']");
          const glyphs = pick("[data-anim='glyph']");
          const dest = pick("[data-anim='dest']");
          const transport = pick("[data-anim='transport']");
          const rule = pick("[data-anim='rule']");
          const track = pick("[data-anim='track']");

          const all = [
            ...chrome,
            ...identity,
            ...glyphs,
            ...dest,
            ...transport,
          ];

          if (reduced) {
            gsap.set(all, { opacity: 1, y: 0, clearProps: "transform" });
            gsap.set([...rule, ...track], { opacity: 1, scaleX: 1 });
            return;
          }

          // One narrative, not scattered fades:
          // chrome wakes -> identity -> controls -> destinations -> transport draws.
          const tl = gsap.timeline({
            defaults: { ease: "power3.out", duration: 0.9 },
          });

          tl.fromTo(
            chrome,
            { opacity: 0, y: -8 },
            { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 },
            0.35,
          )
            .fromTo(
              identity,
              { opacity: 0, y: 16 },
              { opacity: 1, y: 0, stagger: 0.07 },
              "-=0.6",
            )
            .fromTo(
              rule,
              { opacity: 0, scaleX: 0, transformOrigin: "left center" },
              { opacity: 1, scaleX: 1, duration: 1.1 },
              "-=0.55",
            )
            .fromTo(
              glyphs,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.75, stagger: 0.07 },
              "-=0.75",
            )
            .fromTo(
              dest,
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, stagger: 0.09 },
              "-=0.6",
            )
            .fromTo(
              transport,
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 1 },
              "-=0.55",
            )
            // Closing beat: the transport line draws itself across the frame.
            .fromTo(
              track,
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
              "-=0.85",
            );

          return () => {
            tl.kill();
          };
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative h-dvh w-full overflow-hidden bg-ink text-fg"
    >
      <Scene />

      {/* ── Top rail: identity badge + running timecode ─────────────── */}
      <header className="frame-x absolute inset-x-0 top-0 z-20 flex items-center justify-between pt-[clamp(18px,3vh,32px)]">
        {/*
          Identity badge — a small manufactured object, not a status label.
          Monochrome throughout; no accent spent here. The mark is the "S"
          monogram (SumanMark), distinct from Stellar Echoes' star so the
          two authored marks keep separate meanings.
        */}
        <div
          data-anim="chrome"
          className="group legible inline-flex items-center gap-2 rounded-md border border-hair bg-ink-raised/50 px-3 py-1.5 backdrop-blur-[2px] transition-colors duration-200 hover:border-white/20 hover:bg-ink-raised/75"
        >
          <SumanMark className="h-3 w-3 shrink-0 text-muted transition-colors duration-200 group-hover:text-fg" />
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em]">
            <span className="font-semibold text-muted">{channelName}</span>
            <span className="text-dim">.{channelExt}</span>
          </span>
        </div>

        <div
          data-anim="chrome"
          className="legible font-mono text-[0.625rem] uppercase tracking-[0.22em] text-dim"
        >
          <Timecode />
        </div>
      </header>

      {/*
        Zones. On desktop these anchor to the frame edges and the optical
        centre stays empty for the image. On mobile the same zones re-compose
        into a bottom-weighted left-aligned stack — deliberately different,
        not a shrunk desktop.
      */}
      <div className="frame-x absolute inset-0 z-20 flex flex-col justify-end pb-[104px] md:block md:pb-0">
        {/* ── Identity plate ───────────────────────────────────────── */}
        <section className="md:absolute md:bottom-[148px] md:left-[var(--frame)]">
          <div className="flex items-center gap-4">
            {/*
              A lens, not a stock avatar: the inset shadow gives the disc
              real depth (a bezel catching light) rather than a flat
              clipped circle, so it reads as part of the apparatus.
            */}
            <div
              data-anim="identity"
              className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),inset_0_2px_18px_rgba(0,0,0,0.55)] md:h-20 md:w-20"
            >
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="(min-width: 768px) 80px, 64px"
                  className="object-cover"
                />
              ) : (
                /* Designed fallback — not a broken image. */
                <div
                  className="flex h-full w-full items-center justify-center font-display text-xl font-semibold text-fg md:text-2xl"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 30% 20%, rgba(168,182,198,0.28) 0%, rgba(10,13,17,1) 72%)",
                  }}
                >
                  {profile.name.slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h1
                data-anim="identity"
                className="legible font-display text-[2.75rem] font-bold leading-[0.92] tracking-[-0.03em] text-fg md:text-[3.75rem]"
              >
                {profile.name}
              </h1>
              <p
                data-anim="identity"
                className="legible mt-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-muted"
              >
                {profile.handle}
              </p>
            </div>
          </div>

          <p
            data-anim="identity"
            className="legible mt-4 max-w-[22rem] font-display text-base leading-relaxed text-muted"
          >
            {profile.status}
          </p>

          {/* ── Social rail: device controls, not list rows ─────────── */}
          <div
            data-anim="rule"
            className="mt-5 h-px w-[168px] origin-left bg-hair"
          />
          <nav
            aria-label="Profiles"
            className="-mx-3.5 mt-1.5 flex items-center"
          >
            {channels.map((link) => {
              const Icon = channelIcon[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-label={link.label}
                  data-anim="glyph"
                  className="group relative rounded-full p-3.5 text-muted transition-colors duration-200 hover:text-fg focus-visible:text-fg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/55"
                >
                  <Icon className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-[2px] group-focus-visible:-translate-y-[2px]" />
                  {/* Latent metadata, revealed on hover. No layout shift. */}
                  <span className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-dim opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {link.label}
                  </span>
                </a>
              );
            })}
          </nav>
        </section>

        {/* ── Destinations ─────────────────────────────────────────── */}
        <section className="mt-11 flex flex-col gap-3.5 md:absolute md:bottom-[148px] md:right-[var(--frame)] md:mt-0 md:items-end">
          {destinations.map((link) => {
            const Icon = destinationIcon[link.id];
            const isProject = link.id === "stellar-echoes";

            return (
              <div key={link.id} data-anim="dest">
                <a
                  href={link.href}
                  className={`group -m-2 flex items-center gap-3 rounded-sm p-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/55 ${
                    isProject
                      ? "text-fg hover:text-accent focus-visible:text-accent"
                      : "text-muted hover:text-fg focus-visible:text-fg"
                  }`}
                >
                  <Icon className={isProject ? "h-5 w-5" : "h-4 w-4"} />
                  <span
                    className={
                      isProject
                        ? "legible font-mono text-[1.0625rem] font-semibold uppercase tracking-[0.08em]"
                        : "legible font-mono text-[0.8125rem] uppercase tracking-[0.12em]"
                    }
                  >
                    {link.label}
                  </span>
                  <span
                    aria-hidden
                    className="font-mono text-[0.7rem] opacity-0 transition-all duration-200 group-hover:translate-x-[2px] group-hover:opacity-70 group-focus-visible:translate-x-[2px] group-focus-visible:opacity-70"
                  >
                    &#8599;
                  </span>
                </a>
              </div>
            );
          })}
        </section>
      </div>

      <Transport />
    </div>
  );
}
