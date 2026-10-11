import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero, Placeholder } from "@/components/site/parts";
import { categories, categoryInfo, projects, photosForCategory, albumPhotos, investFest, shootAlbums } from "@/lib/site";
import { PhotoGallery } from "@/components/site/photo-gallery";
import { meta } from "@/lib/meta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  validateSearch: z.object({ c: z.enum(["Events", "Worship", "Portraits", "Nature"]).optional().catch(undefined) }),
  head: () => meta("Cinematic Portfolio", "Events, worship, portraits and nature — cinematic work by Astrogomi Media Group in Middle Georgia."),
  component: Work,
});

function Work() {
  const { c } = Route.useSearch();
  const list = c ? projects.filter((p) => p.categories.includes(c)) : projects;
  const photos = photosForCategory(c);
  const tabs = ["All", ...categories];
  return (
    <>
      <PageHero eyebrow="Work" title="Cinematic Portfolio" sub="Stories we've told — through the lens, on location." />
      <section className="py-16">
        <div className="container-ag">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {tabs.map((t) => {
              const active = (t === "All" && !c) || t === c;
              return (
                <Link key={t} to="/work" search={t === "All" ? {} : { c: t }}
                  className={cn("shrink-0 border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em]",
                    active ? "border-gold text-gold" : "border-border text-muted-foreground hover:text-foreground")}>
                  {t}
                </Link>
              );
            })}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {(!c || c === "Events") && (
              <Link to="/work/invest-fest-2026" className="group relative col-span-full block overflow-hidden border border-gold/40 bg-charcoal">
                <img src={albumPhotos(investFest.slug)[0]?.src} alt={albumPhotos(investFest.slug)[0]?.alt} loading="lazy" className="event-photo w-full" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-6 md:p-10">
                  <p className="eyebrow">Featured Album · Events</p>
                  <h2 className="mt-2 font-[family-name:var(--font-bebas)] text-5xl font-normal tracking-[0.06em] text-gold md:text-7xl">INVEST FEST 2026</h2>
                  <p className="mt-1 text-sm text-foreground/90">{investFest.subline}</p>
                </div>
              </Link>
            )}
            {(!c || c === "Events") && shootAlbums.map((a) => {
              const cover = albumPhotos(a.slug)[0];
              return (
                <Link key={a.slug} to="/work/album/$slug" params={{ slug: a.slug }} className="group flex min-w-0 flex-col border border-gold/40 bg-charcoal">
                  <img src={cover?.src} alt={cover?.alt} width={cover?.width} height={cover?.height} loading="lazy" className="event-photo h-auto w-full" />
                  <div className="mt-auto p-5">
                    <p className="eyebrow">Events</p>
                    <h2 className="mt-1 font-[family-name:var(--font-bebas)] text-4xl font-normal tracking-[0.06em] text-gold">{a.title.toUpperCase()}</h2>
                    <p className="text-sm text-muted-foreground">Event coverage by Astrogomi Media Group</p>
                  </div>
                </Link>
              );
            })}
            <PhotoGallery photos={photos.filter((p) => !shootAlbums.some((a) => a.slug === p.album))} />
            {list.map((p) => (
              <Link key={p.slug} to="/work/$slug" params={{ slug: p.slug }} className="group block">
                {p.cover ? <img src={p.cover} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  : <Placeholder label={p.title} className="aspect-[16/10]" />}
                <h3 className="mt-4 text-2xl group-hover:text-gold">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.categories.join(" · ")}</p>
              </Link>
            ))}
            {list.length === 0 && photos.length === 0 && (
              <div className="letterbox col-span-full flex flex-col items-center justify-center border border-border px-6 py-24 text-center">
                <p className="eyebrow">Coming soon</p>
                <h2 className="mt-4 text-3xl md:text-4xl">{c ?? "New work"} is on the way.</h2>
                {c && <p className="mt-4 max-w-md text-muted-foreground">{categoryInfo[c].description}</p>}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
