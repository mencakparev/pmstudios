import { ImageResponse } from "next/og";

// Edge runtime sidesteps a Windows-only bug in this Next.js version's
// Node.js-runtime font resolution for ImageResponse (a `file://` URL built
// from a Windows path throws `TypeError: Invalid URL` during `next build`).
export const runtime = "edge";

export const alt = "P&M Studios — Digital Agency";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0b",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="7.5" stroke="#f5f5f5" strokeWidth="1.3" />
            <ellipse
              cx="12"
              cy="12"
              rx="7.5"
              ry="2.8"
              stroke="#f5f5f5"
              strokeWidth="1.3"
              transform="rotate(-24 12 12)"
            />
          </svg>
          <span style={{ fontSize: 28, color: "#f5f5f5", letterSpacing: 1 }}>P&M Studios</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontSize: 56, color: "#f5f5f5", lineHeight: 1.15, maxWidth: 900 }}>
            Digital foundations, built with precision.
          </span>
          <span style={{ fontSize: 24, color: "#93939b" }}>Web design · Development · Automation — Slovakia</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
