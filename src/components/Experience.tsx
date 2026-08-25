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
  StellarIcon,
} from "@/components/icons";

const channelIcon = {
  github: GitHubIcon,
  instagram: InstagramIcon,
  gmail: GmailIcon,
  discord: DiscordIcon,
} as const;

const destinationIcon = {
  "stellar-echoes": StellarIcon,
  coffee: CoffeeIcon,
} as const;

export default function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);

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
          const tally = pick("[data-anim='tally']");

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
            gsap.set(tally, { opacity: 1 });
            return;
          }

          // The channel is on: a slow breath, never a blink.
          const pulse = gsap.to(tally, {
            opacity: 0.32,
            duration: 1.9,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });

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
            pulse.kill();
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

      {/* ── Top rail: channel mark + running timecode ───────────────── */}
      <header className="frame-x absolute inset-x-0 top-0 z-20 flex items-center justify-between pt-[clamp(18px,3vh,32px)]">
        <div
          data-anim="chrome"
          className="legible flex items-center gap-2.5 font-mono text-[0.625rem] uppercase tracking-[0.22em] text-muted"
        >
          {/*
            Accent use 1 of 3 — the tally light. It breathes rather than
            pings: a channel that is simply on, not a notification asking
            for attention.
          */}
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span
              aria-hidden
              className="absolute -inset-1 rounded-full bg-accent/25 blur-[3px]"
            />
            <span
              data-anim="tally"
              aria-hidden
              className="relative h-1.5 w-1.5 rounded-full bg-accent"
            />
          </span>
          {profile.channel}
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
        <section className="md:absolute md:bottom-[124px] md:left-[var(--frame)]">
          <div className="flex items-center gap-3.5">
            <div
              data-anim="identity"
              className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1 ring-hair"
            >
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              ) : (
                /* Designed fallback — not a broken image. */
                <div
                  className="flex h-full w-full items-center justify-center bg-ink-raised font-mono text-[0.7rem] uppercase tracking-[0.1em] text-dim"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 30% 20%, rgba(148,160,175,0.16) 0%, rgba(10,13,17,1) 70%)",
                  }}
                >
                  {profile.name.slice(0, 1)}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h1
                data-anim="identity"
                className="legible font-display text-[1.75rem] font-medium leading-none tracking-[-0.02em] text-fg md:text-[2rem]"
              >
                {profile.name}
              </h1>
              <p
                data-anim="identity"
                className="legible mt-2 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-dim"
              >
                {profile.handle}
              </p>
            </div>
          </div>

          <p
            data-anim="identity"
            className="legible mt-4 max-w-[22rem] font-display text-[0.875rem] leading-relaxed text-muted"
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
            className="-mx-3.5 mt-1 flex items-center"
          >
            {channels.map((link) => {
              const Icon = channelIcon[link.id];
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-label={link.label}
                  data-anim="glyph"
                  className="group relative rounded-full p-3.5 text-dim transition-colors duration-200 hover:text-fg focus-visible:text-fg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/55"
                >
                  <Icon className="h-[17px] w-[17px] transition-transform duration-200 group-hover:-translate-y-[2px] group-focus-visible:-translate-y-[2px]" />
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
        <section className="mt-11 flex flex-col gap-3 md:absolute md:bottom-[124px] md:right-[var(--frame)] md:mt-0 md:items-end">
          {destinations.map((link) => {
            const Icon = destinationIcon[link.id];
            const isProject = link.id === "stellar-echoes";

            return (
              <div key={link.id} data-anim="dest">
                {isProject && (
                  <p className="legible mb-2 font-mono text-[0.5625rem] uppercase tracking-[0.26em] text-dim md:text-right">
                    Project
                  </p>
                )}
                <a
                  href={link.href}
                  className={`group -m-2 flex items-center gap-2.5 rounded-sm p-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/55 ${
                    isProject
                      ? "text-fg hover:text-accent focus-visible:text-accent"
                      : "text-dim hover:text-muted focus-visible:text-muted"
                  }`}
                >
                  <Icon
                    className={
                      isProject ? "h-3.5 w-3.5" : "h-3 w-3 opacity-80"
                    }
                  />
                  <span
                    className={
                      isProject
                        ? "legible font-mono text-[0.75rem] font-medium uppercase tracking-[0.16em]"
                        : "legible font-mono text-[0.625rem] uppercase tracking-[0.16em]"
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
