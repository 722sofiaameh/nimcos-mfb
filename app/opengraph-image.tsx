import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.brandName}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const shield = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), "public/logos/nimcos-mark.svg")).toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#06281C",
        color: "#F6F3EA",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={shield} width={91} height={112} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, fontWeight: 800 }}>NIMCOS</div>
          <div style={{ fontSize: 16, letterSpacing: 4, color: "rgba(246,243,234,0.68)" }}>MICROFINANCE BANK</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 110, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>{site.tagline}</div>
        <div style={{ marginTop: 28, fontSize: 32, color: "rgba(246,243,234,0.68)" }}>
          Personal banking on your phone.
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 18, letterSpacing: 4, color: "#C9A227" }}>
        NIMCOS&lt;&lt;MICROFINANCE&lt;BANK&lt;&lt;CLEARED&lt;FOR&lt;MORE&lt;&lt;&lt;
      </div>
    </div>,
    size,
  );
}
