"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { GLOBE_RADIUS } from "./constants";

const fresnelVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fresnelFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uPower;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - clamp(dot(viewDir, normalize(vNormal)), 0.0, 1.0), uPower);
    gl_FragColor = vec4(uColor, fresnel * uIntensity);
  }
`;

// Inner core sphere is the only lit surface in the scene (shows off the
// lighting rig and dims far-side wireframe lines for a "solid object"
// read); the outer shell is a hand-written fresnel/rim shader — no
// texture assets, no drei helper, just a plain THREE.ShaderMaterial.
export function Atmosphere() {
  const fresnelMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color("#7fb2c9") },
          uIntensity: { value: 1.1 },
          uPower: { value: 2.4 },
        },
        vertexShader: fresnelVertexShader,
        fragmentShader: fresnelFragmentShader,
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  return (
    <group>
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS * 0.985, 64, 64]} />
        <meshStandardMaterial color="#111114" roughness={0.55} metalness={0.1} />
      </mesh>
      <mesh scale={1.045}>
        <sphereGeometry args={[GLOBE_RADIUS, 48, 48]} />
        <primitive object={fresnelMaterial} attach="material" />
      </mesh>
    </group>
  );
}
