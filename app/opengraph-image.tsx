import { ImageResponse } from "next/og";

export const alt = "AZIM · Admin Zaid Ibáñez Martínez — Entreno modelos. Construyo software.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Logotipo oficial AZIM (sin metadatos C2PA), incrustado para Satori.
const sigilSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="16 20 168 176" width="168" height="176"><title>AZIM</title><defs><mask id="k" maskUnits="userSpaceOnUse" x="0" y="0" width="220" height="220"><rect width="220" height="220" fill="#fff"/><path d="M56 72H144L56 144H144" fill="none" stroke="#000" stroke-width="24" stroke-linejoin="bevel"/></mask><clipPath id="c0"><rect y="50" width="200" height="50"/></clipPath><clipPath id="c1"><rect y="103" width="200" height="12"/></clipPath><clipPath id="c2"><rect y="118" width="200" height="50"/></clipPath></defs><g mask="url(#k)" fill="none" stroke="#f3e9ea" stroke-width="10" stroke-linejoin="bevel"><path d="M32 180V88L88 32H112L168 88V180"/><path d="M32 100L100 148L168 100M100 32V188"/></g><g transform="translate(0 0)"><g clip-path="url(#c0)"><path d="M56 72H144L56 144H144" fill="none" stroke="#e8455f" stroke-width="12" stroke-linejoin="bevel"/></g></g><g transform="translate(14 0)"><g clip-path="url(#c1)"><path d="M56 72H144L56 144H144" fill="none" stroke="#e8455f" stroke-width="12" stroke-linejoin="bevel"/></g></g><g transform="translate(0 0)"><g clip-path="url(#c2)"><path d="M56 72H144L56 144H144" fill="none" stroke="#e8455f" stroke-width="12" stroke-linejoin="bevel"/></g></g></svg>`;
const sigilUri = `data:image/svg+xml;base64,${Buffer.from(sigilSvg).toString("base64")}`;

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
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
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
          <img src={sigilUri} alt="" width={148} height={155} />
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
