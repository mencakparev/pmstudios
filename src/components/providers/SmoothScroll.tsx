"use client";

import { useReducedMotion } from "framer-motion";
import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();

  // Keep the same provider mounted either way (swapping it for a plain
  // fragment would remount the whole tree the instant the media query
  // resolves) and just make it feel effectively native when reduced
  // motion is requested: lerp 1 tracks input 1:1, no smoothing lag.
  const options = reducedMotion
    ? { lerp: 1, duration: 0.05, anchors: true, autoRaf: true }
    : { lerp: 0.1, duration: 1.2, anchors: true, autoRaf: true };

  return (
    <ReactLenis root options={options}>
      {children}
    </ReactLenis>
  );
}
