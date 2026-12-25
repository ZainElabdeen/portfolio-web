import { profile } from "@/content/profile";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = `${profile.name}, ${profile.role.toLowerCase()}`;
export const size = shareImageSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return shareImage({ text: profile.headline });
}
