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
| Identity | **Space Grotesk** | name, status line — the human |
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

## Media readiness

- Video drops in at `/public/media/background.mp4`; `Scene` renders `<video>` when
  configured and falls back to the CSS environment otherwise. No redesign required.
- Audio is **visual-only** in this pass. `Transport` renders the real layout with
  placeholder values and a disabled control — the slot exists so audio does not
  later arrive as a bolted-on widget.
- `prefers-reduced-motion`: environment drift stops, entrance resolves to final state.
