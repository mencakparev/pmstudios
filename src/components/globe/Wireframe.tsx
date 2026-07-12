"use client";

import { useMemo } from "react";
import { Line } from "@react-three/drei";
import { ringPoints, meridianPoints } from "@/lib/spherical";
import { GLOBE_RADIUS } from "./constants";

const LATITUDES = [-60, -30, 0, 30, 60];
const LONGITUDE_STEP = 30;
const WIRE_COLOR = "#9a9aa6";

export function Wireframe() {
  const rings = useMemo(
    () => LATITUDES.map((lat) => ({ lat, points: ringPoints(lat, GLOBE_RADIUS, 128) })),
    []
  );

  const meridians = useMemo(() => {
    const list: { lon: number; points: ReturnType<typeof meridianPoints> }[] = [];
    for (let lon = 0; lon < 360; lon += LONGITUDE_STEP) {
      list.push({ lon, points: meridianPoints(lon, GLOBE_RADIUS, 64) });
    }
    return list;
  }, []);

  return (
    <group>
      {rings.map(({ lat, points }) => (
        <Line
          key={`lat-${lat}`}
          points={points}
          color={WIRE_COLOR}
          lineWidth={lat === 0 ? 1.3 : 1}
          transparent
          opacity={lat === 0 ? 0.32 : 0.16}
        />
      ))}
      {meridians.map(({ lon, points }) => (
        <Line key={`lon-${lon}`} points={points} color={WIRE_COLOR} lineWidth={1} transparent opacity={0.13} />
      ))}
    </group>
  );
}
