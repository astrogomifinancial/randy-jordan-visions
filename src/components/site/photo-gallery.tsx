import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Crest } from "@/components/site/parts";
import type { PortfolioPhoto } from "@/lib/site";

export function PhotoGallery({ photos }: { photos: PortfolioPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = index === null ? undefined : photos[index];
  const move = (direction: number) => {
    setIndex((value) => value === null ? null : (value + direction + photos.length) % photos.length);
  };

  return (
    <>
      {photos.map((photo, photoIndex) => (
        <figure key={photo.src} className="flex min-w-0 flex-col">
          <Button variant="ghost" className="group block h-auto w-full overflow-hidden rounded-none p-0 hover:bg-transparent" aria-label={`View ${photo.alt}`} onClick={() => setIndex(photoIndex)}>
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="h-auto w-full transition-[filter] duration-500 group-hover:brightness-110 motion-reduce:transition-none" />
          </Button>
          <figcaption className="mt-auto pt-4 text-sm text-muted-foreground">{photo.caption}</figcaption>
        </figure>
      ))}
      <Dialog.Root open={current !== undefined} onOpenChange={(open) => { if (!open) setIndex(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-background" />
          <Dialog.Content
            className="fixed inset-0 z-[60] flex h-dvh flex-col bg-background p-4 outline-none md:p-6"
            aria-describedby={undefined}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
              if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
            }}
          >
            <Dialog.Title className="sr-only">Nature photo viewer</Dialog.Title>
            <div className="flex shrink-0 items-center justify-between gap-4">
              <p aria-live="polite" className="text-sm text-muted-foreground">{index === null ? 0 : index + 1} / {photos.length}</p>
              <Dialog.Close asChild><Button variant="ghost" size="icon" className="h-12 w-12" aria-label="Close photo viewer" title="Close"><X /></Button></Dialog.Close>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center"
              onTouchStart={(event) => {
                const touch = event.touches[0];
                touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
              }}
              onTouchEnd={(event) => {
                const touch = event.changedTouches[0];
                const start = touchStart.current;
                touchStart.current = null;
                if (!touch || !start) return;
                const dx = touch.clientX - start.x;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(touch.clientY - start.y)) move(dx < 0 ? 1 : -1);
              }}>
              {current && <img src={current.src} alt={current.alt} width={current.width} height={current.height} className="h-full w-full select-none object-contain" draggable={false} />}
              <Crest className="pointer-events-none absolute bottom-4 right-4 w-16 opacity-20" />
            </div>
            <div className="flex shrink-0 items-center justify-between gap-3 pt-4">
              <Button variant="ghost" size="icon" className="h-12 w-12 shrink-0" aria-label="Previous photo" title="Previous photo" onClick={() => move(-1)} disabled={photos.length < 2}><ChevronLeft /></Button>
              <p className="text-center text-sm text-muted-foreground">{current?.caption}</p>
              <Button variant="ghost" size="icon" className="h-12 w-12 shrink-0" aria-label="Next photo" title="Next photo" onClick={() => move(1)} disabled={photos.length < 2}><ChevronRight /></Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}