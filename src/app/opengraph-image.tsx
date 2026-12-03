import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Element View — Your cameras. Your footage. Your privacy.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background:
          "radial-gradient(circle at 78% 20%, #2E1065 0, #09090B 42%)",
        color: "#FAFAFA",
        padding: "72px 80px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 52,
            height: 52,
            borderRadius: 16,
            background: "linear-gradient(135deg,#8B5CF6,#2E1065)",
            border: "1px solid #C4B5FD",
          }}
        />
        <div style={{ display: "flex" }}>{siteConfig.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 76,
            lineHeight: 0.98,
            fontWeight: 700,
            letterSpacing: -4,
            maxWidth: 980,
          }}
        >
          <div style={{ display: "flex" }}>Your cameras. Your footage.</div>
          <div style={{ display: "flex", color: "#C4B5FD" }}>Your privacy.</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 25,
            color: "#A1A1AA",
            maxWidth: 870,
          }}
        >
          A proposed free, open-source and privacy-first CCTV application.
        </div>
      </div>
      <div style={{ display: "flex", gap: 22, color: "#A1A1AA", fontSize: 18 }}>
        <span>No subscriptions for core features</span>
        <span>•</span>
        <span>No advertising</span>
        <span>•</span>
        <span>Open source</span>
      </div>
    </div>,
    size,
  );
}
