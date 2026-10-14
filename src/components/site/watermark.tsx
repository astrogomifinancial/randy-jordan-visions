import crest from "@/assets/logo-crest.png.asset.json";
import { cn } from "@/lib/utils";

/** Single place to change the portfolio watermark. */
export const watermarkConfig = {
  enabled: true,
  logo: crest.url,
  name: "Randy L. Jordan",
  handle: "", // e.g. "@randyljordan" once confirmed
  font: "var(--font-script), cursive",
  widthPct: 18, // % of photo width
  compactWidthPct: 14, // for photos with baked-in titles
  minPx: 110,
  maxPx: 260,
};

export type WatermarkPlacement = "bottom-right" | "top-right" | "top-left";

/** Place inside a `relative` box that matches the photo's edges. */
export function Watermark({ compact = false, placement = "bottom-right" }: { compact?: boolean; placement?: WatermarkPlacement }) {
  const c = watermarkConfig;
  if (!c.enabled) return null;
  const pct = compact ? c.compactWidthPct : c.widthPct;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none [container-type:inline-size]">
      <div
        className={cn("absolute flex flex-col items-center text-gold opacity-85 [container-type:inline-size]", placement === "bottom-right" ? "bottom-[3cqw]" : "top-[3cqw]")}
        style={{ [placement === "top-left" ? "left" : "right"]: "3cqw", width: `clamp(${c.minPx}px, ${pct}cqw, ${c.maxPx}px)`, filter: "drop-shadow(0 1px 3px rgb(0 0 0 / 0.85))" }}
      >
        <img src={c.logo} alt="" draggable={false} className="h-auto w-[80%]" />
        <span className="mt-[2%] whitespace-nowrap leading-none" style={{ fontFamily: c.font, fontSize: "11.5cqw" }}>{c.name}</span>
        {c.handle && <span className="mt-[2%] text-[7cqw] leading-none">{c.handle}</span>}
      </div>
    </div>
  );
}

export const protectImage = {
  draggable: false,
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
};
