import { meta } from "@/components/blue/copy";
import { OG_SIZE, ogImage } from "@/components/blue/og";

export const alt = meta.title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage();
}
