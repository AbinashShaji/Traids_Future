import { ImageResponse } from "next/og";
import { BRAND_MARK_PATH } from "../components/brand-assets";

export const alt = "Triads Future — Digital Marketing & Creative Agency in Kerala";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 82% 28%, rgba(6, 75, 255, 0.38) 0%, rgba(0, 183, 255, 0.1) 34%, rgba(0, 0, 0, 0) 68%), #000000",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderBottom: "8px solid #064BFF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="52" height="45" viewBox="0 0 281 242" fill="#ffffff">
            <path d={BRAND_MARK_PATH} />
          </svg>
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.24em",
              color: "#e4e4e7",
            }}
          >
            TRIADS FUTURE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Build Brands.
          </div>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              color: "#71717a",
            }}
          >
            Create Momentum.
          </div>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.03em",
              display: "flex",
              gap: "18px",
            }}
          >
            <span style={{ color: "#71717a" }}>Make</span>
            <span style={{ color: "#1677FF" }}>Growth.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>Digital Marketing · Branding · Web · Automation</span>
          <span style={{ color: "#00B7FF", fontWeight: 600 }}>
            Thiruvananthapuram, Kerala
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
