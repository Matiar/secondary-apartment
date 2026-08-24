import { ImageResponse } from "next/og";

export const alt = "Dhaka Prime Flips — verified secondary apartments in Dhaka";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #111827 0%, #1f2937 55%, #92400e 100%)",
          color: "white",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: 0.8,
          }}
        >
          Dhaka Prime Flips
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 920,
            }}
          >
            Verified secondary apartments in Dhaka
          </div>
          <div style={{ display: "flex", fontSize: 28, opacity: 0.85, maxWidth: 820 }}>
            Buy confidently. Sell faster. Gulshan, Banani, Dhanmondi, and other prime neighborhoods.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
