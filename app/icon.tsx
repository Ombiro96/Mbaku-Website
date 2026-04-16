import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 7,
          fontFamily: "Inter, system-ui, sans-serif",
          fontWeight: 700,
          fontSize: 14,
          color: "white",
          letterSpacing: "-0.5px",
        }}
      >
        MP
      </div>
    ),
    { ...size }
  );
}
