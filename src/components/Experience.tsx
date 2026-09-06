"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import gsap from "gsap";
import Timecode from "@/components/Timecode";
import Transport from "@/components/Transport";
import MusicToggle from "@/components/MusicToggle";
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

/*
  Real hrefs landed in profile.ts (github/instagram/discord/linkedin,
  Stellar Echoes, the coffee link) alongside one mailto: (Gmail) — a
  mailto link isn't a browser navigation, so target="_blank" doesn't apply
  to it the way it does to the rest.
*/
const isExternalHref = (href: string) => href.startsWith("http");

type ExperienceProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
};

export default function Experience({ videoRef }: ExperienceProps) {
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
      className="relative h-dvh w-full overflow-hidden text-fg"
    >
      {/*
        ── Top rail: identity badge + running timecode ───────────────
        Controls tier (z-30) — deliberately ABOVE the content tier below,
        not just equal-and-earlier-in-DOM. Equal z-index relying purely on
        DOM order is exactly what let the full-viewport content wrapper's
        empty hit-box swallow clicks meant for the mute button here; see
        the wrapper's own comment below for the actual mechanism.
      */}
      <header className="frame-x pointer-events-auto absolute inset-x-0 top-0 z-30 flex items-center justify-between pt-[clamp(18px,3vh,32px)]">
        {/*
          Identity badge — a small manufactured object, not a status label.
          Monochrome throughout; no accent spent here. The mark is the "S"
          monogram (SumanMark), distinct from Stellar Echoes' star so the
          two authored marks keep separate meanings.
        */}
        <div
          data-anim="chrome"
          className="group legible inline-flex items-center gap-2.5 rounded-md border border-hair bg-ink-raised/50 px-3.5 py-2 backdrop-blur-[2px] transition-colors duration-200 hover:border-white/20 hover:bg-ink-raised/75 sm:gap-3 sm:px-[18px] sm:py-2.5"
        >
          <SumanMark className="h-[18px] w-[18px] shrink-0 text-muted transition-colors duration-200 group-hover:text-fg" />
          {/*
            Fluid, not fixed: at the narrowest phones (320-360px) the frame
            padding alone leaves ~280px for the whole header row, and this
            badge was sized to fit that alongside the mute control + timecode
            only with a slim margin. The clamp only ever engages below
            ~465px width (a plain vw term, no calc()) — from there up it's
            already at the same 1.0625rem this always rendered at, so
            tablet/desktop are pixel-identical to before.
          */}
          <span className="relative inline-block whitespace-nowrap font-mansfield text-[clamp(0.9375rem,3.8vw,1.1875rem)] uppercase tracking-[0.15em]">
            <span className="transition-opacity duration-300 group-hover:opacity-0">
              <span className="font-semibold text-muted">{channelName}</span>
              <span className="text-dim">.{channelExt}</span>
            </span>
            {/*
              Hover-only echo of the entrance shine (EnterGate's ShinyPill,
              same magenta) rather than a new arbitrary hue -- the wordmark
              stays monochrome at rest per the badge's design, and only
              borrows color at the one moment a visitor is already paying
              it attention.
            */}
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,var(--accent),#EE2EFF)] bg-clip-text font-semibold text-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {channelName}.{channelExt}
            </span>
          </span>
        </div>

        <div
          data-anim="chrome"
          className="pointer-events-auto flex items-center gap-2 sm:gap-3"
        >
          <MusicToggle videoRef={videoRef} />
          <span className="legible font-mono text-[0.625rem] uppercase tracking-[0.22em] text-dim">
            <Timecode />
          </span>
        </div>
      </header>

      {/*
        Zones. On desktop these anchor to the frame edges and the optical
        centre stays empty for the image. On mobile the same zones re-compose
        into a bottom-weighted left-aligned stack — deliberately different,
        not a shrunk desktop.

        The bottom offsets below (148px desktop, 104px mobile) are clamped
        to a dvh-based value rather than left as bare pixels: the clamp's
        preferred term is chosen so it still resolves to the original fixed
        number at every viewport height in the tested breakpoint matrix
        (568-1080px) — this is a no-op there, not a redesign — and only
        pulls the offset down on heights shorter than that (a landscape
        phone, or a very short desktop window), where the fixed value would
        otherwise let the identity block collide with the header or the
        mobile stack overflow above pb.

        Content tier (z-20) — pointer-events-none on this wrapper itself.
        This div is `absolute inset-0`, so its own box spans the ENTIRE
        viewport even though its actual content (identity plate,
        destinations) only occupies small regions near the bottom edge.
        Left interactive, that empty box was hit-testable everywhere,
        including over the header's mute button in the top-right — an
        invisible full-screen box beats a same-or-lower-stacked element
        underneath it, regardless of what's actually painted at that point.
        Each section below opts back into pointer-events-auto explicitly,
        so their own links/controls remain fully clickable; nothing else
        in this wrapper can ever intercept a click again.
      */}
      <div className="frame-x pointer-events-none absolute inset-0 z-20 flex flex-col justify-end pb-[clamp(48px,18dvh,104px)] md:block md:pb-0">
        {/* ── Identity plate ───────────────────────────────────────── */}
        <section className="pointer-events-auto relative z-0 self-start md:absolute md:bottom-[clamp(64px,19dvh,148px)] md:left-[var(--frame)]">
          {/*
            Soft atmospheric diffusion — locally blurs and dims the footage
            directly behind the WHOLE identity block (avatar through social
            row) so type stays readable over bright or busy frames, without
            ever touching the text or avatar themselves. A radial mask
            feathers it to nothing at the edges — no visible rectangle, no
            hard boundary, just depth. Sits behind everything else in this
            section via negative z-index, scoped to this section's own
            stacking context (the `relative z-0` above) so it can never
            bleed below the video itself.

            `self-start` on the section (above) matters more than it looks:
            the parent's mobile layout is `flex flex-col`, whose default
            `align-items: stretch` was silently forcing this section to the
            FULL viewport width even though its visible content only used
            the left portion of it. Since this div's `-inset` and the mask's
            percentage-based center are both relative to the section's own
            box, that stretch bug meant the mask's "core" was centered over
            mostly-empty space, not over the actual name/avatar — the real
            cause of the atmosphere missing the name. `self-start` makes the
            section shrink-to-fit its real content on every breakpoint, so
            the math below is always relative to what's actually there.
          */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-28 -z-10"
            style={{
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              backgroundColor: "rgba(5,7,10,0.3)",
              maskImage:
                "radial-gradient(ellipse 75% 70% at 42% 44%, black 0%, black 18%, transparent 88%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 70% at 42% 44%, black 0%, black 18%, transparent 88%)",
            }}
          />

          <div className="flex items-start gap-4">
            {/*
              A lens, not a stock avatar: the inset shadow gives the disc
              real depth (a bezel catching light) rather than a flat
              clipped circle, so it reads as part of the apparatus.
            */}
            <div
              data-anim="identity"
              className="relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),inset_0_2px_18px_rgba(0,0,0,0.55)] md:h-[92px] md:w-[92px]"
            >
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="(min-width: 768px) 92px, 72px"
                  className="object-cover"
                />
              ) : (
                /* Designed fallback — not a broken image. */
                <div
                  className="flex h-full w-full items-center justify-center font-display text-2xl font-semibold text-fg md:text-3xl"
                  style={{
                    background:
                      "radial-gradient(120% 120% at 30% 20%, rgba(168,182,198,0.28) 0%, rgba(10,13,17,1) 72%)",
                  }}
                >
                  {profile.name.slice(0, 1).toUpperCase()}
                </div>
              )}
            </div>

            {/*
              One content column: name, handle, bio and the social row all
              share this single left edge, so everything reads as one
              aligned block instead of the bio/social appearing shifted
              left of the name/handle above them.
            */}
            <div className="min-w-0">
              <h1
                data-anim="identity"
                className="legible font-travax text-[2.25rem] font-normal leading-[0.92] tracking-[-0.03em] text-fg md:text-[4.25rem]"
              >
                {profile.name}
              </h1>
              <p
                data-anim="identity"
                className="legible mt-2.5 font-mono text-[0.75rem] uppercase tracking-[0.2em] text-muted"
              >
                {profile.handle}
              </p>

              <p
                data-anim="identity"
                className="legible mt-4 max-w-[22rem] font-jeanoti text-[1.0625rem] font-bold leading-relaxed text-muted"
              >
                {profile.status}
              </p>

              {/* ── Social rail: device controls, not list rows ───────── */}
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
                      target={isExternalHref(link.href) ? "_blank" : undefined}
                      rel={isExternalHref(link.href) ? "noopener noreferrer" : undefined}
                      className="group pointer-events-auto relative rounded-full p-3.5 text-muted transition-colors duration-200 hover:text-fg focus-visible:text-fg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/55"
                    >
                      <Icon className="h-8 w-8 transition-transform duration-200 group-hover:-translate-y-[2px] group-focus-visible:-translate-y-[2px]" />
                      {/* Latent metadata, revealed on hover. No layout shift. */}
                      <span className="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 whitespace-nowrap font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-dim opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {link.label}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        </section>

        {/* ── Destinations ─────────────────────────────────────────── */}
        <section className="pointer-events-auto mt-11 flex flex-col gap-3.5 md:absolute md:bottom-[clamp(64px,19dvh,148px)] md:right-[var(--frame)] md:mt-0 md:items-end">
          {destinations.map((link) => {
            const Icon = destinationIcon[link.id];
            const isProject = link.id === "stellar-echoes";

            return (
              <div key={link.id} data-anim="dest">
                <a
                  href={link.href}
                  target={isExternalHref(link.href) ? "_blank" : undefined}
                  rel={isExternalHref(link.href) ? "noopener noreferrer" : undefined}
                  className={`group pointer-events-auto -m-2 flex items-center rounded-sm p-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/55 ${
                    isProject
                      ? "gap-3.5 text-fg hover:text-accent focus-visible:text-accent"
                      : "gap-3 text-muted hover:text-coffee-hover hover:shadow-[0_0_22px_-6px_var(--coffee-hover)] focus-visible:text-coffee-hover"
                  }`}
                >
                  {/* Both ~30% up from the prior scale; the ratio between
                      them (and therefore the hierarchy) is unchanged since
                      both grew by the same factor. Coffee's icon has since
                      grown a further, more modest step (21px -> 25px). */}
                  <Icon
                    className={isProject ? "h-[26px] w-[26px]" : "h-[25px] w-[25px]"}
                  />
                  <span
                    className={
                      isProject
                        ? "legible font-mono text-[1.375rem] font-semibold uppercase tracking-[0.08em]"
                        : "legible font-mono text-[1.0625rem] uppercase tracking-[0.12em]"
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
