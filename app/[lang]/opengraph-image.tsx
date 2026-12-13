import { ImageResponse } from "next/og";
import { getDictionary } from "@/lib/dictionary";
import { isLocale } from "@/lib/i18n";

export const alt = "IGGOW — Product & Digital Design Studio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = getDictionary(isLocale(lang) ? lang : "en");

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
          background: "#000",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.06em" }}>IGGOW</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.04em", maxWidth: 1000 }}>
            {dict.hero.title}
          </div>
          <div style={{ fontSize: 28, color: "#A6A6A6" }}>{dict.hero.slogan}</div>
        </div>
      </div>
    ),
    size,
  );
}
