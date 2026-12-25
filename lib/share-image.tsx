import { ImageResponse } from "next/og";

import { profile } from "@/content/profile";

export const shareImageSize = { width: 1200, height: 630 };

/** The picture shown when a page is shared. A heading sits above the text when given. */
export function shareImage({ heading, text }: { heading?: string; text: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a4750",
          color: "#eef6f5",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1040 }}>
          {heading && (
            <div style={{ fontSize: 68, lineHeight: 1.15, marginBottom: 24 }}>{heading}</div>
          )}
          <div style={{ fontSize: heading ? 36 : 56, lineHeight: heading ? 1.35 : 1.25 }}>
            {text}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 36 }}>
          <div style={{ width: 120, height: 10, background: "#f4b62c", marginBottom: 32 }} />
          <div>{profile.name}</div>
          <div style={{ color: "#c3dad8", marginTop: 8 }}>
            {heading ? `${profile.role}, ${profile.location}` : profile.location}
          </div>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
