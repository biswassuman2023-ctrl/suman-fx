"use client";

import { useState } from "react";
import Experience from "@/components/Experience";
import EnterGate from "@/components/EnterGate";

/*
  EntryExperience -> EnterGate -> Experience.

  Experience is untouched: it mounts fresh once the gate reveals it, so its
  own existing entrance timeline runs exactly as it always has — this is the
  same mount-triggered flow the page already used, just deferred behind a
  deliberate threshold instead of firing immediately on load.

  Two flags, not one, because "reveal" and "fully gone" are different
  moments: Experience must mount partway through the gate's own exit (for
  the brief overlap that removes the seam), while the gate itself stays in
  the DOM until its exit animation actually finishes.
*/
export default function EntryExperience() {
  const [entered, setEntered] = useState(false);
  const [showGate, setShowGate] = useState(true);

  return (
    <>
      {entered && <Experience />}
      {showGate && (
        <EnterGate
          onReveal={() => setEntered(true)}
          onExitComplete={() => setShowGate(false)}
        />
      )}
    </>
  );
}
