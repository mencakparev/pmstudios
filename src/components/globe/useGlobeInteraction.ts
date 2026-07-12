"use client";

import { type RefObject, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useDrag } from "@use-gesture/react";
import { damp } from "maath/easing";
import type { Group } from "three";

const BASE_ROTATE_SPEED = 0.055; // radians/sec, idle auto-rotation
const DRAG_SENSITIVITY = 0.0055; // radians of rotation per pixel of drag movement
const SMOOTH_TIME = 0.7; // seconds for inertia to settle back into the idle speed

/**
 * Drives the globe's rotation: a constant slow spin at rest, direct 1:1
 * rotation while dragging, and — on release — the last tracked angular
 * speed eased back toward the idle speed via exponential damping (not
 * decayed to zero and restarted), which is what avoids any snap or jitter.
 */
export function useGlobeInteraction(groupRef: RefObject<Group>, reducedMotion: boolean) {
  const gl = useThree((state) => state.gl);
  const speed = useRef({ y: BASE_ROTATE_SPEED });
  const dragging = useRef(false);
  const prevRotationY = useRef<number | null>(null);
  const baseSpeed = reducedMotion ? BASE_ROTATE_SPEED * 0.3 : BASE_ROTATE_SPEED;

  useDrag(
    ({ dragging: isDragging, delta: [dx] }) => {
      dragging.current = !!isDragging;
      if (isDragging && groupRef.current) {
        groupRef.current.rotation.y += dx * DRAG_SENSITIVITY;
      }
    },
    { target: gl.domElement }
  );

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || delta <= 0) return;

    if (dragging.current) {
      if (prevRotationY.current !== null) {
        speed.current.y = (group.rotation.y - prevRotationY.current) / delta;
      }
      prevRotationY.current = group.rotation.y;
    } else {
      prevRotationY.current = null;
      damp(speed.current, "y", baseSpeed, SMOOTH_TIME, delta);
      group.rotation.y += speed.current.y * delta;
    }
  });
}
