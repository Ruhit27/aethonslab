import { en } from "@/components/company/copy.en";
import { OG_SIZE, ogImage } from "@/components/company/og";

export const alt = en.meta.title;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage();
}
