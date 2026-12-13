import { ImageResponse } from "next/og";

export const alt = "AZIM · Admin Zaid Ibáñez Martínez — Entreno modelos. Construyo software.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bars = [
  { width: 44, opacity: 0.35 },
  { width: 60, opacity: 0.5 },
  { width: 76, opacity: 0.68 },
  { width: 92, opacity: 0.85 },
  { width: 108, opacity: 1 },
];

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
          background: "#130B0D",
          color: "#F3E9EA",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {bars.map((bar) => (
            <div
              key={bar.width}
              style={{
                width: bar.width,
                height: 6,
                borderRadius: 3,
                background: "#E8455F",
                opacity: bar.opacity,
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, color: "#E8455F", letterSpacing: 4 }}>
            {"// SOFTWARE · DATA · DEEP LEARNING"}
          </div>
          <div style={{ fontSize: 84, lineHeight: 1.02, marginTop: 20, letterSpacing: -3 }}>
            Admin Zaid Ibáñez Martínez
          </div>
          <div style={{ fontSize: 34, color: "#F4B6C2", marginTop: 22 }}>
            Entreno modelos. Construyo software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "#A08F91",
            letterSpacing: 2,
          }}
        >
          <span>AZIM</span>
          <span>azimstudio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
