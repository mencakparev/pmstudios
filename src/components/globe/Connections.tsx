"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import type { Mesh, MeshBasicMaterial } from "three";
import type { Line2 } from "three-stdlib";
import { slerpOnSphere } from "@/lib/spherical";
import { nodes } from "./nodeData";
import { GLOBE_RADIUS } from "./constants";

const ARC_SEGMENTS = 48;
const TRAVEL_DURATION = 2.2;
const MAX_CONCURRENT = 2;
const SPAWN_MIN_MS = 2600;
const SPAWN_MAX_MS = 5200;

interface ActiveConnection {
  id: number;
  from: number;
  to: number;
}

let connectionId = 0;

function pickPair(): [number, number] {
  const a = Math.floor(Math.random() * nodes.length);
  let b = Math.floor(Math.random() * (nodes.length - 1));
  if (b >= a) b += 1;
  return [a, b];
}

function ConnectionArc({ from, to, onDone }: { from: number; to: number; onDone: () => void }) {
  const points = useMemo(() => {
    const a = new THREE.Vector3(...nodes[from].position);
    const b = new THREE.Vector3(...nodes[to].position);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= ARC_SEGMENTS; i++) {
      pts.push(slerpOnSphere(a, b, i / ARC_SEGMENTS, GLOBE_RADIUS, 0.22));
    }
    return pts;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lineRef = useRef<Line2>(null);
  const pointRef = useRef<Mesh>(null);
  const pointMaterialRef = useRef<MeshBasicMaterial>(null);
  const startRef = useRef<number | null>(null);
  const doneRef = useRef(false);

  useFrame(({ clock }) => {
    if (doneRef.current) return;
    if (startRef.current === null) startRef.current = clock.getElapsedTime();
    const elapsed = clock.getElapsedTime() - startRef.current;
    const t = Math.min(1, elapsed / TRAVEL_DURATION);
    const fade = t < 0.15 ? t / 0.15 : t > 0.75 ? Math.max(0, (1 - t) / 0.25) : 1;

    if (lineRef.current) lineRef.current.material.opacity = fade * 0.5;
    if (pointMaterialRef.current) pointMaterialRef.current.opacity = fade;

    const index = Math.min(ARC_SEGMENTS, Math.floor(t * ARC_SEGMENTS));
    const point = points[index];
    if (pointRef.current && point) pointRef.current.position.copy(point);

    if (t >= 1) {
      doneRef.current = true;
      onDone();
    }
  });

  return (
    <group>
      <Line ref={lineRef} points={points} color="#7fb2c9" lineWidth={1} transparent opacity={0} />
      <mesh ref={pointRef}>
        <sphereGeometry args={[0.024, 10, 10]} />
        <meshBasicMaterial ref={pointMaterialRef} color="#cfe9f2" toneMapped={false} transparent opacity={0} />
      </mesh>
    </group>
  );
}

export function Connections({ reducedMotion }: { reducedMotion: boolean }) {
  const [active, setActive] = useState<ActiveConnection[]>([]);
  const activeRef = useRef<ActiveConnection[]>(active);
  activeRef.current = active;

  const spawn = useCallback(() => {
    if (activeRef.current.length >= MAX_CONCURRENT) return;
    const [from, to] = pickPair();
    setActive((prev) => [...prev, { id: connectionId++, from, to }]);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      const delay = SPAWN_MIN_MS + Math.random() * (SPAWN_MAX_MS - SPAWN_MIN_MS);
      timeout = setTimeout(() => {
        spawn();
        schedule();
      }, delay);
    };
    schedule();
    return () => clearTimeout(timeout);
  }, [reducedMotion, spawn]);

  // Skipped entirely under reduced motion, per the brief.
  if (reducedMotion) return null;

  return (
    <group>
      {active.map((c) => (
        <ConnectionArc
          key={c.id}
          from={c.from}
          to={c.to}
          onDone={() => setActive((prev) => prev.filter((x) => x.id !== c.id))}
        />
      ))}
    </group>
  );
}
