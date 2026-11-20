import { ImageResponse } from "next/og";
import { LogoArt, logoColors } from "@/components/layout/logo";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  // iOS rounds the corners itself, so the gradient fills the whole square behind the mark.
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: `linear-gradient(45deg, ${logoColors.violet}, ${logoColors.indigo} 50%, ${logoColors.blue})`,
        }}
      >
        <svg viewBox="0 0 32 32" width="180" height="180">
          <LogoArt uid="apple" />
        </svg>
      </div>
    ),
    size,
  );
}
