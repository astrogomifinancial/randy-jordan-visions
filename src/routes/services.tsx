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
          <div className="container-ag grid gap-8 md:grid-cols-12">
            <span className="font-display text-gold md:col-span-1">{c.no}</span>
            <div className="md:col-span-5">
              <h2 className="text-4xl md:text-6xl">{c.title}</h2>
              <p className="mt-3 font-script text-3xl text-gold">{c.line}</p>
            </div>
            <div className="md:col-span-6">
              <ul className="grid grid-cols-2 gap-3 text-foreground/85">{c.items.map((i) => <li key={i}>— {i}</li>)}</ul>
              <div className="mt-8"><GoldButton to="/contact" variant="ghost">{c.cta}</GoldButton></div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
