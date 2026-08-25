import { media } from "@/data/profile";
import { PlayIcon } from "@/components/icons";

/*
  The signature element: a transport pinned to the very bottom edge of the
  viewport, running the full width of the frame.

  It reads simultaneously as the scrubber of the footage and the progress of
  the track — which is exactly the point. It is what makes the whole viewport
  read as one media object rather than a page with a widget on it.

  Audio is NOT implemented this pass. The control is genuinely disabled and
  says so; nothing here pretends to be a working player. The slot exists so the
  real audio system has somewhere to land instead of arriving bolted on.
*/
export default function Transport() {
  const hasTrack = Boolean(media.track.title);

  return (
    // Controls tier (z-30), matching the header's mute button — the same
    // deliberate tier for every real interactive control, not just
    // whatever DOM order happens to fall out of.
    <div className="absolute inset-x-0 bottom-0 z-30" data-anim="transport">
      <div className="frame-x flex items-end justify-between pb-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={!hasTrack}
            aria-label={hasTrack ? "Play track" : "No audio loaded yet"}
            className="group pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-hair text-dim transition-colors duration-200 hover:enabled:border-accent/50 hover:enabled:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/60 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <PlayIcon className="h-2.5 w-2.5 translate-x-[1px]" />
          </button>

          <p className="legible font-mono text-[0.625rem] uppercase tracking-[0.2em] text-dim">
            {hasTrack ? (
              <>
                <span className="text-muted">{media.track.title}</span>
                {media.track.artist ? ` — ${media.track.artist}` : null}
              </>
            ) : (
              "no signal"
            )}
          </p>
        </div>

        <p className="legible font-mono text-[0.625rem] tracking-[0.2em] text-dim tnum">
          --:--
        </p>
      </div>

      {/* Full-bleed hairline. The accent fill is the third and last accent use. */}
      <div
        data-anim="track"
        className="relative h-px w-full origin-left bg-hair-soft"
      >
        <div
          data-anim="progress"
          className="absolute left-0 top-0 h-px bg-accent"
          style={{ width: "0%" }}
        />
      </div>
    </div>
  );
}
