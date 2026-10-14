import { createFileRoute } from "@tanstack/react-router";
import { PageHero, GoldButton } from "@/components/site/parts";
import { priceLabel, pricingNote, serviceCatalog } from "@/lib/booking-pricing";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/retainers")({
  head: () => meta("Monthly Retainers", "Monthly content retainers from Astrogomi Media Group in Middle Georgia: Starter, Growth, and Premium plans for ongoing photo and video."),
  component: Retainers,
});

function Retainers() {
  const plans = serviceCatalog.filter((s) => s.group === "Retainer");
  return (
    <>
      <PageHero eyebrow="Retainers" title="Monthly Retainers" sub="Ongoing content, every month." />
      <section className="py-16 md:py-24">
        <div className="container-ag">
          <div className="grid gap-4 sm:grid-cols-3">
            {plans.map((p) => (
              <article key={p.id} className="flex flex-col border border-border bg-charcoal p-6 md:p-8">
                <h2 className="font-display text-2xl">{p.title.replace(" Retainer", "")}</h2>
                <p className="mt-4 font-display text-4xl text-gold">{priceLabel(p.price)}</p>
                <div className="mt-auto pt-8"><GoldButton to="/book" search={{ service: p.id }} variant="ghost">Book This</GoldButton></div>
              </article>
            ))}
          </div>
          <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-muted-foreground">{pricingNote}</p>
        </div>
      </section>
    </>
  );
}
