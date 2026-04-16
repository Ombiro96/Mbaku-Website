import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0074C5",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          fontFamily: "Inter, system-ui, sans-serif",
          fontWeight: 700,
          fontSize: 80,
          color: "white",
          letterSpacing: "-2px",
        }}
      >
        MP
      </div>
    ),
    { ...size }
  );
}
