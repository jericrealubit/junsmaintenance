import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/constants";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/logo.png"),
    "base64"
  );
  const logoSrc = `data:image/png;base64,${logoData}`;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#171717",
          fontFamily: "sans-serif",
          padding: "0 100px",
        }}
      >
        {/* Logo's wordmark is navy-on-transparent, so it needs its native
            light background — placing it directly on the charcoal canvas
            below would make the "Jun's" script and pill outline unreadable. */}
        <div
          style={{
            display: "flex",
            backgroundColor: "#F8F8F8",
            borderRadius: 24,
            padding: 20,
            marginBottom: 36,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori (next/og) requires a plain <img>, not next/image */}
          <img src={logoSrc} width={200} height={200} alt="" />
        </div>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 700, color: "#ffffff" }}>
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#DC5810",
            marginTop: 16,
            fontWeight: 600,
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
