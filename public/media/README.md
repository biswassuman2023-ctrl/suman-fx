# Drop media here

Place your files in this folder using these exact names:

- `background.mp4` — the fullscreen background video
- `poster.jpg` (optional) — a still frame shown before the video loads

Then open `src/data/profile.ts` and set:

```ts
export const media = {
  backgroundVideo: "/media/background.mp4",
  poster: "/media/poster.jpg", // or null if you skip it
  ...
};
```

`Scene` picks up `backgroundVideo` automatically — no other code changes
needed. Leaving it `null` keeps the current CSS stand-in environment.

A few things worth knowing before you drop in a file:

- **Loop it well.** A short (8–12s), well-compressed loop reads better and
  loads faster than one long clip.
- **Keep it light.** This plays fullscreen behind the whole interface —
  aim for a modest bitrate rather than a large master export.
- **Mind the mobile crop.** `object-fit: cover` on a phone keeps only the
  centre ~30% of a 16:9 frame's width. Compose the shot so the important
  part survives that crop.
