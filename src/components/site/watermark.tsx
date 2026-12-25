import scriptLogo from "@/assets/logo-script.png.asset.json";
import scriptLogoAvif from "@/assets/optimized/logo-script.avif";

/** Single place to change the portfolio watermark (file, name, opacity, size, on/off). */
export const watermarkConfig = {
  enabled: true,
  logo: scriptLogo.url,
  logoAvif: scriptLogoAvif,
  name: "Randy L. Jordan",
  font: "var(--font-script), cursive",
  opacity: 0.38,
  widthPct: 18, // % of photo width
  marginPct: 2.5, // % of photo width from the bottom and right edges
  minPx: 100,
  maxPx: 280,
};

export type WatermarkPlacement = "bottom-right" | "top-right" | "top-left";

/**
 * Place inside a `relative` box that matches the photo's edges.
 * Always bottom-right, by Randy's rule; legacy props are accepted and ignored.
 */
export function Watermark(_props: { compact?: boolean; placement?: WatermarkPlacement } = {}) {
  const c = watermarkConfig;
  if (!c.enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 select-none [container-type:inline-size]">
      <div
        className="absolute flex flex-col items-center text-gold [container-type:inline-size]"
        style={{
          right: `${c.marginPct}cqw`,
          bottom: `${c.marginPct}cqw`,
          width: `clamp(${c.minPx}px, ${c.widthPct}cqw, ${c.maxPx}px)`,
          opacity: c.opacity,
          filter: "drop-shadow(0 1px 2px rgb(0 0 0 / 0.35))",
        }}
      >
        <picture className="contents"><source className="hidden" type="image/avif" srcSet={c.logoAvif} /><img src={c.logo} alt="" draggable={false} className="h-auto w-full" /></picture>
        <span className="mt-[2%] whitespace-nowrap leading-none" style={{ fontFamily: c.font, fontSize: "13cqw" }}>{c.name}</span>
      </div>
    </div>
  );
}

export const protectImage = {
  draggable: false,
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
};
