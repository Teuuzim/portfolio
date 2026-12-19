import { ImageResponse } from "next/og";
import { HERO_NAME } from "@/constants/hero-constants";

export const alt = `${HERO_NAME} | Full-Stack Developer & AI Automation Specialist`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card, drawn at build time so it never drifts from the site's colors. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#f2f4ff",
          background:
            "radial-gradient(60% 70% at 85% 15%, rgba(236,72,153,0.45), transparent 70%), radial-gradient(50% 60% at 10% 90%, rgba(47,212,238,0.35), transparent 70%), #05060f",
        }}
      >
        <div style={{ fontSize: 30, color: "#2fd4ee", letterSpacing: 6 }}>PORTFÓLIO</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24 }}>{HERO_NAME}</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#b3acee" }}>
          Full-Stack Developer & AI Automation Specialist
        </div>
      </div>
    ),
    size,
  );
}
