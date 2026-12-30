import { ImageResponse } from "next/og";

export const alt = "Midhun O, GenAI and full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#005a5f", color: "#fff" }}>
        <div style={{ fontSize: 210, letterSpacing: -10, lineHeight: 1 }}>Midhun O</div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 42 }}>
          <div style={{ width: 34, height: 34, borderRadius: 17, background: "#ffb22e", marginRight: 24 }} />
          GenAI and full-stack engineer, Bengaluru
        </div>
      </div>
    ),
    size,
  );
}
