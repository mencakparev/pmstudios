import * as THREE from "three";

const DEG2RAD = Math.PI / 180;

export function latLonToVector3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const phi = (90 - latDeg) * DEG2RAD;
  const theta = (lonDeg + 180) * DEG2RAD;
  return new THREE.Vector3().setFromSphericalCoords(radius, phi, theta);
}

/** Closed loop of points tracing a full latitude circle. */
export function ringPoints(latDeg: number, radius: number, segments = 128): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const lon = (i / segments) * 360 - 180;
    points.push(latLonToVector3(latDeg, lon, radius));
  }
  return points;
}

/** Pole-to-pole arc at a fixed longitude. */
export function meridianPoints(lonDeg: number, radius: number, segments = 64): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const lat = (i / segments) * 180 - 90;
    points.push(latLonToVector3(lat, lonDeg, radius));
  }
  return points;
}

/** Evenly distributed points on a sphere via the golden-angle spiral — deterministic, no clustering. */
export function fibonacciSpherePoints(count: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = count > 1 ? 1 - (i / (count - 1)) * 2 : 0;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;
    points.push(new THREE.Vector3(x, y, z).multiplyScalar(radius));
  }
  return points;
}

/** Great-circle interpolation between two points on a sphere, with a sine-shaped radial bulge so arcs read as arches rather than surface-hugging lines. */
export function slerpOnSphere(
  a: THREE.Vector3,
  b: THREE.Vector3,
  t: number,
  radius: number,
  bulge = 0.18
): THREE.Vector3 {
  const angle = a.angleTo(b);
  const sinAngle = Math.sin(angle);

  if (sinAngle < 1e-6) {
    return a.clone().lerp(b, t).normalize().multiplyScalar(radius);
  }

  const w1 = Math.sin((1 - t) * angle) / sinAngle;
  const w2 = Math.sin(t * angle) / sinAngle;
  const point = new THREE.Vector3(
    a.x * w1 + b.x * w2,
    a.y * w1 + b.y * w2,
    a.z * w1 + b.z * w2
  );

  const bulgeFactor = 1 + Math.sin(t * Math.PI) * bulge;
  return point.normalize().multiplyScalar(radius * bulgeFactor);
}

/** Tiny deterministic PRNG (mulberry32) so decorative randomness (node pulse phase/period) is stable across reloads instead of reshuffling every mount. */
export function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
