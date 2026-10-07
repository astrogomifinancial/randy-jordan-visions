import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Placeholder, GoldButton } from "@/components/site/parts";
import { projects } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/film")({
  head: () => meta("Filmmaking", "Short films, music videos, commercials and narrative projects — Astrogomi Media Group brings the production to your location."),
  component: Film,
});

const caps = ["Cinematography", "Camera operation", "Location production", "Visual storytelling", "Short films", "Music videos", "Commercials", "Promotional films", "Narrative projects"];

function Film() {
  const films = projects.filter((p) => p.categories.includes("Film"));
  return (
    <>
      <PageHero eyebrow="Filmmaking" title={<>Have a story?<br /><span className="text-gold">Let's shoot it.</span></>}
        sub="We can participate in productions from concept through visual execution — and come directly to your location." />
      <section className="py-20">
        <div className="container-ag">
          <ul className="flex flex-wrap gap-3">{caps.map((c) => <li key={c} className="border border-border px-4 py-2 text-sm">{c}</li>)}</ul>
          <h2 className="mt-20 text-3xl md:text-5xl">Films</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {films.map((f) => f.videoUrl
              ? <iframe key={f.slug} src={f.videoUrl} title={f.title} loading="lazy" className="aspect-video w-full" allowFullScreen />
              : <Placeholder key={f.slug} label={f.title} className="aspect-video" />)}
            {films.length === 0 && [1, 2].map((n) => <Placeholder key={n} label="Film — coming soon" className="aspect-video" />)}
          </div>
          <div className="mt-14"><GoldButton to="/contact">Let's Make a Film</GoldButton></div>
        </div>
      </section>
    </>
  );
}
