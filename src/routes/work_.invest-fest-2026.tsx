import { createFileRoute, Link } from "@tanstack/react-router";
import { GoldButton } from "@/components/site/parts";
import { PhotoGallery } from "@/components/site/photo-gallery";
import { albumPhotos, investFest } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/work_/invest-fest-2026")({
  head: () => meta("Invest Fest 2026", "Invest Fest 2026 event coverage by Astrogomi Media Group. The energy, the people, and the moments.", "/work/invest-fest-2026"),
  component: Album,
});

function Album() {
  const photos = albumPhotos(investFest.slug);
  return (
    <div className="letterbox font-[family-name:var(--font-montserrat)]">
      <section className="pb-10 pt-36 md:pt-44">
        <div className="container-ag">
          <Link to="/work" search={{ c: "Events" }} className="eyebrow hover:text-foreground">← Events</Link>
          <h1 className="mt-6 font-[family-name:var(--font-bebas)] text-6xl font-normal tracking-[0.06em] text-gold md:text-8xl lg:text-9xl">INVEST FEST 2026</h1>
          <p className="mt-3 text-sm font-semibold uppercase tracking-[0.24em] text-foreground/90">{investFest.subline}</p>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">The energy, the people, and the moments. Here's Invest Fest 2026.</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="container-ag grid grid-flow-dense gap-6 md:grid-cols-2 lg:grid-cols-3">
          <PhotoGallery photos={photos} variant="event" />
        </div>
      </section>
      <section className="border-t border-border py-20 text-center">
        <div className="container-ag">
          <h2 className="font-[family-name:var(--font-bebas)] text-4xl font-normal tracking-[0.06em] text-gold md:text-6xl">Hosting an event? Let's capture it.</h2>
          <div className="mt-8"><GoldButton to="/book">Book a Shoot</GoldButton></div>
        </div>
      </section>
    </div>
  );
}
