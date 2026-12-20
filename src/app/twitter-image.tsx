import { ImageResponse } from "next/og";
import { renderOgImage } from "@/lib/og";

export const alt =
  "Muhammad Zulfiqar — Dairy Farm Assistant with 5 years of hands-on experience. A steady hand for healthier herds.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(renderOgImage(), {
    ...size,
  });
}
