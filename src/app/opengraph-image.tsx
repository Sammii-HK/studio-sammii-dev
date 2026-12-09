import { ImageResponse } from "next/og";

export const alt = "Studio Sammii: an independent creative technology studio in London";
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
          padding: 72,
          background: "linear-gradient(135deg, #f4f1ff 0%, #ffeef3 55%, #e9fbf3 100%)",
          color: "#111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 2, textTransform: "uppercase", color: "#4b45d6" }}>Studio Sammii</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>
            Design, code and motion in one independent studio
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#444" }}>
            Websites, interactive experiences, data visualisation and AI. London.
          </div>
        </div>
        <div style={{ fontSize: 28, color: "#555" }}>studio.sammii.dev</div>
      </div>
    ),
    size,
  );
}
