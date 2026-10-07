import { createFileRoute } from "@tanstack/react-router";
import { PageHero, GoldButton } from "@/components/site/parts";
import { chapters } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/services")({
  head: () => meta("Services", "Photography, videography, cinematography and film production — weddings, families, events, business, real estate, automotive and more."),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="What We Create" sub="Every project is a story. Choose your chapter." />
      {chapters.map((c) => (
        <section key={c.no} className="border-b border-border py-20">
          <div className="container-ag service-row grid gap-8">
            <span className="font-display text-gold">{c.no}</span>
            <div className="min-w-0">
              <h2 className="chapter-title text-3xl">{c.title}</h2>
              <p className="mt-3 font-script text-3xl text-gold">{c.line}</p>
            </div>
            <div className="min-w-0">
              <ul className="grid grid-cols-2 gap-3 text-foreground/85">{c.items.map((i) => <li key={i}>— {i}</li>)}</ul>
              <div className="mt-8"><GoldButton to="/contact" variant="ghost">{c.cta}</GoldButton></div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
