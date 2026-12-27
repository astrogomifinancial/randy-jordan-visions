import type { ImgHTMLAttributes } from "react";
import { avifFor } from "@/lib/site";

/**
 * An <img> that serves the smaller AVIF copy when one exists, with the original as fallback.
 * The picture is "contents" and the source "hidden" so only the img takes part in grid/flex layouts.
 */
export function Photo(props: ImgHTMLAttributes<HTMLImageElement> & { src?: string }) {
  const avif = avifFor(props.src);
  if (!avif) return <img {...props} />;
  return (
    <picture className="contents">
      <source className="hidden" type="image/avif" srcSet={avif} />
      <img {...props} />
    </picture>
  );
}
