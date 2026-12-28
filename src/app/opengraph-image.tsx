import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ranjith Krishnamoorthi — Software Engineer in the Making";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          padding: "72px 84px",
          color: "#F4F4F5",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#C8A97E",
          }}
        >
          <span>RK · The Engineering Experience</span>
          <span style={{ color: "#A1A1AA" }}>Coimbatore, IN</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: "-0.04em",
              lineHeight: 0.96,
            }}
          >
            RANJITH
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 0.98,
              color: "#D6DCE5",
            }}
          >
            KRISHNAMOORTHI
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 28,
              color: "#A1A1AA",
            }}
          >
            Software Engineer in the Making · Distributed Systems &amp; AI
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 18,
            color: "#A1A1AA",
          }}
        >
          <span>B.Tech AI &amp; DS · V.S.B. CETC · CGPA 8.5 · Class of 2028</span>
          <span style={{ color: "#F4F4F5" }}>MeshFlow · CropFlow</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
