"use client";

import { Canvas } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { GlobeScene } from "./GlobeScene";
import { PostFX } from "./PostFX";

// Bloom is hand-rolled directly on the peer-clean "postprocessing" package
// in PostFX.tsx rather than via @react-three/postprocessing's React
// wrapper, which throws at runtime here (its declared peers want React
// 19/R3F v9; this project runs React 18/R3F v8) — confirmed by an actual
// browser test, not just the peer-range mismatch on paper.
export function GlobeCanvas() {
  const reducedMotion = !!useReducedMotion();

  return (
    <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 4.4], fov: 42 }}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 2, 4]} intensity={1.1} />
      <pointLight position={[-3, -1.5, -2]} intensity={0.7} color="#7fb2c9" />

      <GlobeScene reducedMotion={reducedMotion} />

      <PostFX />
    </Canvas>
  );
}
