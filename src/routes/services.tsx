import { createFileRoute } from "@tanstack/react-router";
import { PageHero, GoldButton, NowBooking } from "@/components/site/parts";
import { categories, categoryInfo, servicesLine } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/services")({
  head: () => meta("Services", servicesLine),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title="What We Create" sub={servicesLine} />
      {categories.map((c) => (
        <section key={c} className="border-b border-border py-20">
          <div className="container-ag service-row grid gap-8">
            <span className="font-display text-gold">{categoryInfo[c].no}</span>
            <h2 className="chapter-title min-w-0 text-3xl">{c}</h2>
            <div className="min-w-0">
              <p className="text-foreground/85">{categoryInfo[c].description}</p>
              <div className="mt-8"><GoldButton to="/work" search={{ c }} variant="ghost">View {c}</GoldButton></div>
            </div>
          </div>
        </section>
      ))}
      <section className="py-20"><div className="container-ag"><NowBooking /></div></section>
    </>
  );
}
