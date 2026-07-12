import { fibonacciSpherePoints, mulberry32 } from "@/lib/spherical";
import { GLOBE_RADIUS } from "./constants";

export const NODE_COUNT = 12;

export interface GlobeNode {
  id: number;
  position: [number, number, number];
  phase: number;
  period: number;
}

const rand = mulberry32(1337);

export const nodes: GlobeNode[] = fibonacciSpherePoints(NODE_COUNT, GLOBE_RADIUS * 1.01).map(
  (position, id) => ({
    id,
    position: [position.x, position.y, position.z],
    phase: rand() * Math.PI * 2,
    period: 3 + rand() * 3,
  })
);
