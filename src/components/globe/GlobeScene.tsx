"use client";

import { useRef } from "react";
import type { Group } from "three";
import { Atmosphere } from "./Atmosphere";
import { Wireframe } from "./Wireframe";
import { Nodes } from "./Nodes";
import { Connections } from "./Connections";
import { useGlobeInteraction } from "./useGlobeInteraction";

export function GlobeScene({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<Group>(null);
  useGlobeInteraction(groupRef, reducedMotion);

  return (
    <group ref={groupRef}>
      <Atmosphere />
      <Wireframe />
      <Nodes reducedMotion={reducedMotion} />
      <Connections reducedMotion={reducedMotion} />
    </group>
  );
}
