"use client";

import dynamic from "next/dynamic";
import { GlobeErrorBoundary } from "./GlobeErrorBoundary";
import { GlobeFallback } from "./GlobeFallback";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas").then((mod) => mod.GlobeCanvas), {
  ssr: false,
  loading: () => <GlobeFallback />,
});

export function Globe() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <GlobeErrorBoundary>
        <GlobeCanvas />
      </GlobeErrorBoundary>
    </div>
  );
}
