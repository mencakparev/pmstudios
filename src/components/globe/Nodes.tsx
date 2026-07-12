"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";
import { nodes } from "./nodeData";

export function Nodes({ reducedMotion }: { reducedMotion: boolean }) {
  const refs = useRef<(Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const amplitude = reducedMotion ? 0.06 : 0.28;
    for (let i = 0; i < nodes.length; i++) {
      const mesh = refs.current[i];
      if (!mesh) continue;
      const { phase, period } = nodes[i];
      const pulse = Math.sin((t / period) * Math.PI * 2 + phase) * 0.5 + 0.5;
      mesh.scale.setScalar(1 + pulse * amplitude);
    }
  });

  return (
    <group>
      {nodes.map((node, i) => (
        <mesh
          key={node.id}
          position={node.position}
          ref={(el) => {
            refs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.022, 12, 12]} />
          <meshBasicMaterial color="#eef7fa" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
