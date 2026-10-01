import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} - ${site.tagline}`;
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
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          background: "linear-gradient(135deg, #eff6ff 0%, #ffffff 55%)",
          fontFamily: "Plus Jakarta Sans, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "44px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "34px",
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ color: "#0f172a", fontSize: "28px", fontWeight: 600 }}>
            Al Instant Trade
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#0f172a",
            fontSize: "68px",
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            maxWidth: "900px",
          }}
        >
          <span>AI-powered automated trading</span>
          <span style={{ color: "#2563eb" }}>without reading charts all day</span>
        </div>

        <div
          style={{
            marginTop: "28px",
            color: "#64748b",
            fontSize: "30px",
            maxWidth: "820px",
          }}
        >
          Crypto, forex, equities & commodities - $250 minimum deposit, no
          subscription fee, full control, 24/7 support.
        </div>
      </div>
    ),
    { ...size }
  );
}
