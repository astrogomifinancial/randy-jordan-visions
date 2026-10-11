import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { GoldButton, PageHero } from "@/components/site/parts";
import { PhotoGallery } from "@/components/site/photo-gallery";
import { albumPhotos, shootAlbums } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/work_/album/$slug")({
  loader: ({ params }) => {
    const album = shootAlbums.find((a) => a.slug === params.slug);
    if (!album) throw notFound();
    return { album };
  },
  head: ({ loaderData }) => loaderData
    ? meta(loaderData.album.title, `${loaderData.album.title} — event coverage by Astrogomi Media Group.`)
    : meta("Album not found", "This Astrogomi Media Group album is not available."),
  notFoundComponent: () => <PageHero eyebrow="Events" title="Album not found" />,
  component: Album,
});

function Album() {
  const { album } = Route.useLoaderData();
  const photos = albumPhotos(album.slug);
  return (
    <div className="letterbox font-[family-name:var(--font-montserrat)]">
      <section className="pb-10 pt-36 md:pt-44">
        <div className="container-ag">
          <Link to="/work" search={{ c: "Events" }} className="eyebrow hover:text-foreground">← Events</Link>
          <h1 className="mt-6 font-[family-name:var(--font-bebas)] text-6xl font-normal uppercase tracking-[0.06em] text-gold md:text-8xl">{album.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{album.intro}</p>
        </div>
      </section>
      <section className="pb-24">
        <div className="container-ag grid gap-6 md:grid-cols-2">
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
