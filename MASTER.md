# suman-fx — MASTER design system

Single source of truth. Every token used in implementation comes from here.

---

## Concept

**suman-fx is a personal broadcast that never stops running.**

The page is not a document containing media. It is a **viewing apparatus** with a
channel running through it. The video is the broadcast, the audio is its sound,
and the interface is the *chrome of the device you are watching it on* — a channel
mark, a running timecode, a transport line, a small identity plate.

The visitor did not open a webpage. They **tuned in**.

This metaphor is load-bearing, not decorative. It supplies:

| Need | What the metaphor gives it |
| --- | --- |
| Why metadata exists | timecode, channel id, transport readout — device chrome, not filler |
| Why the media chrome is permanent | a channel always has transport |
| Why UI sits at the edges | apparatus chrome frames the image; the centre is the image |
| Why the accent is warm | it is the device's own indicator light, not colour from the scene |
| Why the page looks unfinished without video | it *is* unfinished — the broadcast has not been loaded yet |

### Anti-goals (from two failed attempts)

- Centred single column of name / bio / links — the universal template signature
- Display-scale name — reads as portfolio hero at any size above ~2.25rem
- Decorative serif — borrowed luxury costume, unrelated to subject
- Whitespace without tension — absence, not restraint
- Glass cards, neon, particles, cursor trails, gradient wallpaper

---

## Visual thesis

> Near-black cool broadcast chrome over a live image: a compact grotesque identity
> plate paired with mono device metadata, edge-anchored around an empty optical
> centre, held together by frame-wide grain and hairlines, with a single muted
> amber indicator light as the only colour.

## Interaction thesis

> Slow cinematic arrival (1800–2600ms staged sequence, `power3.out`) resolving into
> a still frame that breathes; hover reveals latent metadata in 180–240ms without
> moving layout; no bounce, no elastic, no scroll behaviour, no parallax,
> no cursor effects — the apparatus is calm once it has arrived.

---

## Color

Monochrome cool base, one warm indicator.

| Token | Value | Role |
| --- | --- | --- |
| `--ink` | `#05070A` | base; the unlit device |
| `--ink-raised` | `#0A0D11` | rare raised plane |
| `--fg` | `#E6E8EA` | primary type |
| `--fg-muted` | `#A8AEB6` | secondary type, metadata — 9.0:1 |
| `--fg-dim` | `#7C848E` | tertiary, inactive glyphs — 5.3:1 |
| `--accent` | `#E0A458` | **indicator light only** |
| `--hair` | `rgba(255,255,255,0.10)` | hairlines, zone edges |
| `--hair-soft` | `rgba(255,255,255,0.06)` | secondary hairlines |

**Accent budget — exactly two uses. Nothing else may consume it.**
1. The transport progress fill
2. Hover state of the primary project (Stellar Echoes)

The identity badge (top-left) is deliberately monochrome — a manufactured
interface object, not a status light. It spent no accent budget.

**Contrast strategy:** background luminance is unpredictable once real footage
lands. Legibility is solved with *local scrims + text-shadow*, never with an
opaque panel. Every text token is verified ≥ 4.5:1 against `--ink`.

---

## Typography

Two faces, strict non-overlapping roles. No third face.

| Role | Family | Usage |
| --- | --- | --- |
| Identity | **Bricolage Grotesque** | name, status line — the human |
| Interface | **Geist Mono** | every label, timecode, handle, readout — the device |

The system lives at the **small end of the scale**. Only the name exceeds 1rem.
Hierarchy comes from case, tracking and weight — never from size jumps.

| Step | Size | Weight | Tracking | Case |
| --- | --- | --- | --- | --- |
| `name` | 2rem / 1.75rem mobile | 500 | -0.02em | lowercase |
| `status` | 0.875rem | 400 | 0 | sentence |
| `link` | 0.75rem | 500 | 0.08em | uppercase |
| `meta` | 0.6875rem | 400 | 0.16em | uppercase |
| `micro` | 0.625rem | 400 | 0.2em | uppercase |
| `timecode` | 0.75rem | 400 | 0.12em | tabular nums |

---

## Spacing & layout

Base unit `4px`. Scale: `4 8 12 16 24 32 48 64 80`.

**Density rule:** HIGH within a cluster, LOW between clusters. That contrast *is*
the composition.

**Safe area** (broadcast title-safe logic): `clamp(20px, 4vw, 40px)` inset from
every viewport edge. All chrome anchors to this inset.

### Desktop zones

```
┌──────────────────────────────────────────────────────────┐
│ ● SUMAN.FX                                  00:04:12 TC  │  channel · timecode
│                                                          │
│                                                          │
│                     ( the image )                        │  centre stays EMPTY
│                                                          │
│  suman                                                   │
│  @suman.fx  ·  status line                               │  identity plate
│  ──────────────                                          │
│  ⌾ ⌾ ⌾ ⌾                          STELLAR ECHOES  ↗      │  rail · destinations
│                                   buy me a coffee        │
│ ▸ track — artist ────────────────────────────────────────│  transport (bottom edge)
└──────────────────────────────────────────────────────────┘
```

### Mobile — re-composed, not shrunk

Zones collapse to a **bottom-weighted left-aligned stack**. The environment keeps
the upper ~45% of the frame (media stays the subject). Channel mark and timecode
remain a top rail. Transport stays pinned to the bottom edge. Touch targets ≥ 44px.

---

## Shape, material, depth

- **Radius:** `2px` hairline elements, `full` for avatar and transport glyph. Nothing else. No large radii.
- **No cards.** Zones are defined by hairlines, proximity and local scrim.
- **Depth is atmospheric, not geometric** — blur, luminance falloff, translucency, grain. Effectively no drop shadows.
- **Frame-wide grain** at 4–6% over media *and* UI together. This is the primary embedding device: shared grain stops the eye parsing foreground and background as two layers.
- **Local scrim:** soft radial darkening under text clusters for legibility over footage.

---

## Iconography

Monochrome, HUD-scale `15–17px`. Brand marks stay authentic (recognisability is the
point); authored marks match their optical weight. No colour brand logos.

---

## Motion tokens

| Token | Value |
| --- | --- |
| `--e-out` | `cubic-bezier(0.16, 1, 0.3, 1)` (power3.out equivalent) |
| `--d-micro` | `180ms` |
| `--d-hover` | `240ms` |
| `--d-enter` | `900ms` |
| `--d-env` | `2400ms` |
| stagger | `70ms` |

**Entrance sequence (one narrative, not scattered fades):**

`environment establishes → channel mark + timecode → identity plate → social rail → destinations → transport line draws`

**Forbidden:** bounce, elastic, spring overshoot, scroll-triggered anything,
parallax, particles, cursor trails, chromatic aberration, audio-reactivity (deferred).

---

## Component states

Every interactive element implements: **default, hover, focus-visible, active**.
Focus rings are never removed — they use `--accent` at reduced opacity.

---

## Interaction layering

Two deliberate z-index tiers inside `Experience`, not equal-and-hope:

| Tier | z-index | Contains |
| --- | --- | --- |
| Content | `z-20` | Identity plate, social rail, destinations |
| Controls | `z-30` | Header (badge + mute + timecode), Transport |

**Every full-viewport wrapper is `pointer-events-none` by default; every
actual interactive element opts back in with `pointer-events-auto`
explicitly.** This is the load-bearing rule, not the z-index numbers.

The bug this fixed: `Experience`'s content wrapper (identity + destinations)
is `absolute inset-0` — its own box spans the *entire* viewport even though
its real content only occupies small regions near the bottom edge. At equal
z-index and later in the DOM than the header, that wrapper's empty,
invisible box was still fully hit-testable everywhere — including over the
header's mute button — and won the hit-test there, since a same-or-higher
box beats whatever is underneath it regardless of what's actually painted
at that point. Clicks on the mute button were landing on this empty wrapper
instead, which (depending on exact geometry) could pass through or resolve
to whatever else shared that stacking level.

Fix: the wrapper itself is `pointer-events-none`; the two `<section>`s
inside it (identity plate, destinations) are `pointer-events-auto`, and the
actual links/controls (social icons, Stellar Echoes, Buy Me a Coffee, the
mute button, Transport's play button) all carry `pointer-events-auto`
explicitly too, rather than relying purely on inheritance. Scene's video/
grade/vignette/grain layers already carry `pointer-events-none` (see
Enter Sequence's bug note below for that earlier, related fix).

Stellar Echoes and Buy Me a Coffee's own hit area was checked and is not
oversized: `-m-2` + `p-2` is a standard, symmetric 8px touch-target pad
that nets to zero visual change — nowhere near enough to reach the header,
and not the cause of this bug.

---

## Enter Sequence

A scoped addition, not a replacement of anything above. `EnterGate` is the
threshold rendered before `Experience` first mounts (`EntryExperience` →
`EnterGate` → `Experience`). Unlike the main page, it has no environment: no
video stand-in, no drift, no motion in the frame itself. The video and audio
live on the other side of ENTER, not on this screen.

**Visual thesis:** a small, dead-centre typographic mark — SUMAN.FX above a
single ENTER control — on an almost-still dark field, with large,
deliberate negative space around it. A threshold, not a landing screen.

**Interaction thesis:** the ENTER control is a small piece of glass
hardware — `bg-ink-raised` + hairline border + backdrop blur, the same
material the top-left badge already uses elsewhere in this system, scaled
up. Resting is quiet; hover brightens the surface and border and lifts the
control 1px; active compresses it (scale 0.97) back to neutral. A 100ms
scale-down on activation, then the mark and control step back together
(300ms) before the field itself fades (550ms, `power2.inOut`).

**Typography:** no separate register this time — `EnterGate` reuses the
same two faces as `Experience` (Bricolage Grotesque for the wordmark, Geist
Mono for the control), because this screen is a quiet prelude to the site's
identity, not a different production. The wordmark carries its own internal
contrast: `SUMAN` bold and tight-tracked, `.FX` smaller, lighter, and looser
— the same bold/dim, tight/wide relationship the main page's own top-left
badge already uses, scaled up to be the whole screen instead of a corner
mark.

**Content is deliberately minimal:** SUMAN.FX and ENTER. No tagline, no
status copy, no invented descriptor. Nothing else earns a place on this
screen.

**Transition sequence:** content commits (fade + slight rise-back, 300ms) →
field recedes (550ms, `power2.inOut`) → `Experience` mounts underneath
during the last ~35% of the recede, so its own untouched entrance timeline
begins while the gate is still finishing its exit — the overlap is what
removes the seam, not a hard cut. Total gate-side choreography lands
~0.85–1.1s. Reduced motion collapses this to one 350ms opacity fade with no
choreography, then an instant, fully-settled `Experience` (which already
sets its own final state instantly under reduced motion, unmodified).

**Accent budget:** the gate spends none. Same rule as the main page.

**No badge, no timecode on this screen.** The main page's top-left identity
badge is deliberately not reused here — the centred wordmark IS this
screen's identity treatment, and repeating the badge would duplicate it
rather than support it.

**Bug fixed:** the gate's root (`fixed inset-0 z-50`, covering the whole
viewport) stayed mounted and fully interactive for its entire ~0.8s exit
fade — opacity animating to 0 does not disable pointer-events, so the
invisible gate kept swallowing every click on the page, including on
`Experience`'s own controls underneath, until the fade finished and it
unmounted. Fixed by setting `pointerEvents = "none"` on the root the
instant `handleActivate` runs, before any animation starts — the gate stops
intercepting clicks immediately, not once it's finished disappearing.
Scene's grade/vignette/video layers picked up the same `pointer-events-none`
treatment its grain layer already had, for the same reason.

---

## Media environment

Real video with muxed audio is live — **one media element, one playback
clock.** `background 2.mp4` (the active file as of this pass — swapped in
from the original `background.mp4`, still sitting alongside it unused)
already contains its own audio track (confirmed by inspecting the file's
box structure directly: a `soun`/`mp4a` track alongside the `vide`/`avc1`
one), so there is deliberately no separate
`<audio>` element anywhere in this system. An earlier version of this
implementation played `audio.mp3` as a second, independent element
alongside the muted video — two `HTMLMediaElement`s never share a decode
clock, so the pair drifted a little further apart on every loop. Collapsing
to the video's own embedded track makes that class of bug structurally
impossible: video and audio are the same stream, decoded together, so they
cannot drift from each other.

`Scene` lives in `EntryExperience` (mounted once, for the whole session)
instead of inside `Experience`, because the ENTER gesture needs the actual
`<video>` element to already exist at click time — audio can only start
from a `.play()` call made directly inside that click handler; a play()
issued after a later React remount is not reliably honored by browsers.
`Scene` still renders in the exact same fixed position it always did, so
nothing about either approved composition looks different.

**Files:**
- `src/data/profile.ts` — `media.backgroundVideo` (`/media/background%202.mp4`,
  the single authoritative source) and `media.treatment` (the only place
  overlay opacity, vignette strength, brightness, contrast, saturation and
  initial volume live — tune there, nowhere else). No `audioTrack` field —
  if the footage is ever replaced with a silent file, mux the new
  soundtrack into it before dropping it in, rather than reintroducing a
  second element.
- `src/components/Scene.tsx` — renders one `<video loop playsInline
  preload="auto">`, **not muted** (its own track is the soundtrack now) and
  **without** `autoPlay`. Accepts a `videoRef` prop so the parent can call
  `.play()` directly from the gesture.
- `src/components/EntryExperience.tsx` — owns the one ref; `startMedia()`
  sets `video.volume` then calls `.play()`, with a `.catch()` so a rejected
  promise (codec issue, browser quirk) warns to console and never blocks or
  crashes the transition — the visitor still gets in either way.
- `src/components/EnterGate.tsx` — `onActivate` fires first, synchronously,
  at the top of the click handler, before the exit timeline starts. This is
  the literal user gesture; everything else follows it.

**Looping:** native `<video loop>` on the single element. Because video and
audio are one stream, the browser's own decode pipeline guarantees they
reach the end and restart together — there's no second clock for the loop
boundary to expose. If a visible stutter at the loop point is ever
observed, the fix is an explicit reset on the same element (e.g. resetting
`currentTime` near `ended`), never a second media element.

**Future controls** (mute/unmute, volume, play/pause — not built yet):
all operate on the one `videoRef` — `.muted`, `.volume`, `.paused` /
`.play()` / `.pause()`. Simpler than the two-element design it replaced,
since there's nothing to keep in sync.

**Transport's audio slot is still visual-only** (`media.track.title` /
`.artist` stay `null`, "no signal" still shows) — a real music UI (play/
pause, progress, track metadata) is a separate future pass, not this one.
`audio.mp3` remains on disk at `public/media/audio.mp3`, unreferenced by
any code — left in place rather than deleted, since removing a
user-provided asset isn't this pass's call to make.

`prefers-reduced-motion`: environment drift stops, entrance resolves to
final state, media still plays normally — reduced motion governs the visual
transition only, never whether audio/video starts.

**Mute control** (`MusicToggle`, top-right, next to the timecode): toggles
`.muted` directly on the same `videoRef` the background video already
plays from — never a second element, never pause/restart. `Experience`
takes a `videoRef` prop for this reason, forwarded straight through from
`EntryExperience`. Revised from an initial small circular treatment (too
generic, too easy to miss) to a 48px `rounded-lg` box with a genuinely
visible `border-2 border-white/20` — a precision control, not a pill and
not a bare icon. Hover brightens the border/surface/icon and adds a
restrained neutral-white glow (`rgba` of the `--fg` token, never a UI
accent color) plus a 1.03 scale — light catching the glass, not a status
light.

**Destinations scale:** Stellar Echoes and Buy Me a Coffee are both ~30%
up from their original sizes (icons and text). Both grew by the same
factor, so the ratio between them — and therefore which one reads as
primary — is unchanged. Buy Me a Coffee's icon has since grown a further,
smaller step (21px → 25px) on its own.

**Buy Me a Coffee hover — one-off accent.** `--coffee-hover` (`#F4B8C4`, a
warm baby pink) is deliberately separate from `--accent` and its two-use
budget — it belongs to this single link only, never rests, never appears
anywhere else. On hover the text/icon (via `currentColor`) shift to it and
a soft `box-shadow` glow appears at the same color. 12:1 contrast against
`--ink`, verified.

**Identity area — presence bump, not a redesign.** Avatar 64/80px →
72/92px, name 2.75rem/3.75rem → 3rem/4.25rem, handle 0.6875rem → 0.75rem,
bio 1rem → 1.0625rem, social icons 20px → 24px. Modest, proportional
increases — the avatar/name/handle relationship is unchanged, just scaled.

**Localized atmosphere behind the identity block:** a single absolutely
positioned div, `backdrop-filter: blur(40px)` + a `rgba(5,7,10,0.3)` tint,
feathered by a radial `mask-image` (`ellipse 75% 70% at 42% 44%, black 0%,
black 18%, transparent 88%`) — a small opaque core and a long fade tail, so
it dissolves smoothly with no visible boundary. Sized via `-inset-28` on
the identity `<section>` rather than a fixed pixel box, so it scales with
the section's own footprint instead of being a breakpoint-specific hack.
Requires the section to carry `relative z-0` and the div itself `-z-10`,
so it paints behind the section's own normal-flow content while staying
safely above `Scene`'s video. `pointer-events-none` throughout.

**Bug fixed — the atmosphere missed the name.** The identity `<section>`
sits inside a `flex flex-col` wrapper on mobile, whose default
`align-items: stretch` was silently forcing the section to the *full*
viewport width even though its visible content only used the left portion
of it. Since the atmosphere div's `-inset` and the mask's percentage-based
center are both relative to the section's own box, that stretch bug meant
the mask's core was centered over mostly-empty space, not over the actual
name — the atmosphere was there, just aimed at the wrong point. Fixed by
adding `self-start` to the section, which makes it shrink-to-fit its real
content on every breakpoint (harmless on desktop, where `md:absolute`
already took the section out of flex layout entirely). Name, handle, bio,
and the social row were also restructured into one shared content column
beside the avatar (previously bio/social were separate section-level
siblings starting at the avatar's left edge, not the text's) — this is
what fixed the reported misalignment, and incidentally is also what makes
the section's shrink-to-fit width now correctly include the full name.

**"NO SIGNAL" (bottom-left, in `Transport`) — investigated, kept.** This is
not leftover scaffold: `Transport`'s own file comment and this document's
Media environment section both already describe it as the deliberate,
disabled placeholder for a future track title/artist/progress UI — visual
before functional on purpose, exactly as `media.track.title` being `null`
was designed to render. It reads "no signal" because there is genuinely no
track metadata yet (the audio comes from the video's own embedded stream,
which carries no title/artist). Nothing to remove; explained rather than
touched, per instruction.
