"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, RenderPass, EffectPass, BloomEffect } from "postprocessing";
import * as THREE from "three";

// @react-three/postprocessing's EffectComposer/Bloom throws at runtime in
// this project (its declared peers want React 19/R3F v9; here it's React
// 18/R3F v8 — see GlobeCanvas.tsx). This hand-rolls the same bloom pass
// directly on the peer-clean "postprocessing" package instead, wired
// through useThree/useFrame the way @react-three/postprocessing itself
// does internally, so it isn't exposed to that mismatch at all.
export function PostFX() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);

  const composer = useMemo(() => {
    const instance = new EffectComposer(gl, {
      frameBufferType: THREE.HalfFloatType,
      multisampling: 4,
    });
    instance.addPass(new RenderPass(scene, camera));
    const bloom = new BloomEffect({
      mipmapBlur: true,
      intensity: 0.7,
      luminanceThreshold: 0.55,
      luminanceSmoothing: 0.2,
      radius: 0.6,
    });
    instance.addPass(new EffectPass(camera, bloom));
    return instance;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl]);

  useEffect(() => {
    composer.setMainScene(scene);
    composer.setMainCamera(camera);
  }, [composer, scene, camera]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
  }, [composer, size]);

  useEffect(() => composer.dispose, [composer]);

  // A positive render priority hands the whole render loop over to this
  // callback — R3F stops auto-rendering the scene once any useFrame
  // subscriber has priority > 0, which is exactly what's needed since the
  // composer (not the default renderer.render call) must own the frame.
  useFrame(
    (_, delta) => {
      composer.render(delta);
    },
    1
  );

  return null;
}
