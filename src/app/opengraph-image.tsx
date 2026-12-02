import { ImageResponse } from "next/og";

import { OgArt } from "@/components/og-art";

export const alt =
  "Doctor de Computadores — Tu tecnología merece funcionar al máximo";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(<OgArt />, size);
}
