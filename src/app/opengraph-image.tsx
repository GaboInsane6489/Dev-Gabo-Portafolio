import { ImageResponse } from "next/og";

export const alt =
  "Gabriel González | Software Engineer & Full Stack Developer";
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
          backgroundColor: "#ffffff",
          padding: "72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "1px solid #e5e5e5",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "22px",
            color: "#525252",
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              backgroundColor: "#2563eb",
            }}
          />
          <span>Caracas, Venezuela · Remoto / Híbrido</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              color: "#0a0a0a",
              lineHeight: 1.05,
            }}
          >
            Hola, soy Gabriel
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 500,
              color: "#2563eb",
            }}
          >
            Software Engineer · Next.js, TypeScript, BFF & AI Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e5e5e5",
            paddingTop: "28px",
            fontSize: "22px",
            color: "#737373",
          }}
        >
          <span>Obeltech C.A. · HarryPotterHead · IUJO</span>
          <span>github.com/GaboInsane6489</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
