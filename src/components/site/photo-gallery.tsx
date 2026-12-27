import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Watermark, protectImage } from "@/components/site/watermark";
import type { PortfolioPhoto } from "@/lib/site";
import { Photo } from "@/components/site/photo";
import { cn } from "@/lib/utils";

export function PhotoGallery({ photos, variant = "default" }: { photos: PortfolioPhoto[]; variant?: "default" | "event" }) {
  const [index, setIndex] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = index === null ? undefined : photos[index];
  const event = variant === "event";
  const lastTap = useRef(0);
  const [touch, setTouch] = useState(false);
  useEffect(() => { setTouch(window.matchMedia("(pointer: coarse)").matches); }, []);
  const openedAt = useRef(0);
  const open = (i: number) => { openedAt.current = Date.now(); setIndex(i); };
  // Ignore the ghost click that follows a double-tap so the viewer does not close instantly.
  const close = () => { if (Date.now() - openedAt.current > 450) setIndex(null); };
  const move = (direction: number) => {
    setIndex((value) => value === null ? null : (value + direction + photos.length) % photos.length);
  };

  return (
    <>
      {photos.map((photo, photoIndex) => (
        <figure key={photo.src} className={cn("flex min-w-0 flex-col", event && photo.wide && "md:col-span-2")}>
          <Button variant="ghost" className={cn("group block h-auto w-full select-none rounded-none p-0 hover:bg-transparent", event ? "overflow-visible" : "overflow-hidden")} aria-label={`View ${photo.alt} full screen`}
            style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}
            onClick={(e) => e.preventDefault()}
            onDoubleClick={() => open(photoIndex)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); open(photoIndex); } }}
            onTouchEnd={() => {
              const now = Date.now();
              if (now - lastTap.current < 320) { lastTap.current = 0; open(photoIndex); } else lastTap.current = now;
            }}>
            <span className={cn("relative block", event && "event-photo")}>
              <Photo src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" {...protectImage}
                className={cn("block h-auto w-full", !event && "transition-[filter] duration-500 group-hover:brightness-110 motion-reduce:transition-none")} />
              <Watermark />
            </span>
          </Button>
          <figcaption className="mt-auto pt-4 text-sm text-muted-foreground">
            {photo.embeddedTitle
              ? (photo.belowLabel ?? <><p className="eyebrow">{photo.category}</p><p className="mt-1">Middle Georgia</p></>)
              : photo.caption}
          </figcaption>
        </figure>
      ))}
      {photos.length > 0 && (
        <p className="col-span-full text-center text-xs tracking-wide text-muted-foreground/70">
          {touch ? "Double-tap a photo to view full screen" : "Double-click a photo to view full screen"}
        </p>
      )}
      <Dialog.Root open={current !== undefined} onOpenChange={(open) => { if (!open) setIndex(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-background" />
          <Dialog.Content
            className="fixed inset-0 z-[60] flex h-dvh flex-col bg-background p-2 md:p-6 outline-none"
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
              if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
            }}
          >
            <Dialog.Title className="sr-only">Photo viewer</Dialog.Title>
            <div className="flex shrink-0 items-center justify-between gap-4">
              <p aria-live="polite" className="text-sm text-muted-foreground">{index === null ? 0 : index + 1} / {photos.length}</p>
              <Dialog.Close asChild><Button variant="ghost" size="icon" className="h-12 w-12" aria-label="Close photo viewer" title="Close"><X /></Button></Dialog.Close>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center"
              onClick={(e) => { if (e.target === e.currentTarget) close(); }}
              onTouchStart={(e) => {
                const touch = e.touches[0];
                touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
              }}
              onTouchEnd={(e) => {
                const touch = e.changedTouches[0];
                const start = touchStart.current;
                touchStart.current = null;
                if (!touch || !start) return;
                const dx = touch.clientX - start.x;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(touch.clientY - start.y)) move(dx < 0 ? 1 : -1);
              }}>
              {current && (
                <div className="relative inline-block" onDoubleClick={close}>
                  <Photo src={current.src} alt={current.alt} width={current.width} height={current.height} {...protectImage} className={`block h-auto ${current.description ? "max-h-[calc(100dvh-14rem)]" : "max-h-[calc(100dvh-9rem)]"} w-auto max-w-full select-none object-contain [touch-action:manipulation]`} />
                  <Watermark />
                </div>
              )}
            </div>
            <div className="flex shrink-0 items-center justify-between gap-3 pt-4">
              <Button variant="ghost" size="icon" className="h-12 w-12 shrink-0" aria-label="Previous photo" title="Previous photo" onClick={() => move(-1)} disabled={photos.length < 2}><ChevronLeft /></Button>
              <div className="min-w-0 max-w-xl text-center">
                <p className="text-sm text-muted-foreground">{current?.caption}</p>
                {current?.description && <p className="mt-1 text-xs leading-relaxed text-muted-foreground/80">{current.description}</p>}
              </div>
              <Button variant="ghost" size="icon" className="h-12 w-12 shrink-0" aria-label="Next photo" title="Next photo" onClick={() => move(1)} disabled={photos.length < 2}><ChevronRight /></Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
