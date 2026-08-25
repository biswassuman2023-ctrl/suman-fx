"use client";

import { useEffect, useRef } from "react";

/*
  Session timecode — counts up from arrival in HH:MM:SS.

  This is the composition's one piece of live metadata, and it is honest: it
  measures how long you have been tuned in, inventing no personal facts about
  Suman. Written straight to the DOM via a ref rather than through state, so a
  once-per-second tick never re-renders the tree.
*/
export default function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const start = Date.now();

    const tick = () => {
      const total = Math.floor((Date.now() - start) / 1000);
      const hh = String(Math.floor(total / 3600)).padStart(2, "0");
      const mm = String(Math.floor(total / 60) % 60).padStart(2, "0");
      const ss = String(total % 60).padStart(2, "0");
      if (ref.current) ref.current.textContent = `${hh}:${mm}:${ss}`;
    };

    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Server and first client render agree on 00:00:00 — no hydration mismatch.
  return (
    <span ref={ref} className="tnum">
      00:00:00
    </span>
  );
}
