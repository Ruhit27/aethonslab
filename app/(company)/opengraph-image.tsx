import { meta } from "@/components/home/copy";
import { OG_SIZE, ogImage } from "@/components/home/og";

export const alt = meta.title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage();
}
