import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, GoldButton, NowBooking } from "@/components/site/parts";
import { priceLabel, pricingNote, serviceCatalog, sessionPackages, type ServiceGroup, type ServiceItem, type Wardrobes } from "@/lib/booking-pricing";
import { serviceSections } from "@/lib/site";

const title = "Photography, Video, Editing & Marketing Services | Astrogomi Media (AMG)";
const description =
  "Photography, video, editing and marketing in Middle Georgia. Explore starting prices for portraits, events, real estate, music videos & brand content.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": serviceCatalog
    .filter((s) => s.group !== "Custom Quote" && s.group !== "Retainer")
    .map((s) => ({
      "@type": "Service",
      name: s.title,
      serviceType: s.group,
      ...(s.blurb ? { description: s.blurb } : {}),
      provider: { "@type": "LocalBusiness", name: "Astrogomi Media Group", alternateName: "AMG", telephone: "+1-478-578-4072", email: "AstrogomiMedia@gmail.com" },
      areaServed: { "@type": "Place", name: "Middle Georgia" },
      ...(s.price.type === "from" || s.price.type === "hourly"
        ? { offers: { "@type": "Offer", priceCurrency: "USD", price: s.price.amount } }
        : {}),
    })),
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Services,
});

const byGroup = (g: ServiceGroup) => serviceCatalog.filter((s) => s.group === g);

function ServiceCard({ s }: { s: ServiceItem }) {
  return (
    <article id={s.id} className="grid min-w-0 scroll-mt-44 gap-6 border-t border-gold/25 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] md:gap-12 md:py-10">
      <div className="min-w-0">
      <h3 className="font-display text-2xl uppercase leading-snug md:text-4xl">{s.title}</h3>
      {s.blurb && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.blurb}</p>}
      {s.kind === "session" && (
        <ul className="mt-4 space-y-2 text-sm text-foreground/85">
          {([1, 2, 3] as Wardrobes[]).map((w) => (
            <li key={w} className="flex flex-wrap justify-between gap-x-3 border-b border-border/60 pb-2">
              <span>{w} wardrobe{w > 1 ? "s" : ""} · {sessionPackages[w].duration} · {sessionPackages[w].photos} edited photos</span>
              <span className="text-gold">${sessionPackages[w].price}</span>
            </li>
          ))}
        </ul>
      )}
      {s.includes && (
        <ul className="mt-4 space-y-1.5 text-sm text-foreground/85">
          {s.includes.map((i) => <li key={i} className="flex gap-2"><span className="text-gold">·</span>{i}</li>)}
        </ul>
      )}
      </div>
      <div className="min-w-0 md:text-right">
        <p className="eyebrow">{s.price.type === "custom" ? "Pricing" : "Starting at"}</p>
        <p className="mt-1 font-display text-2xl text-gold">{priceLabel(s.price)}</p>
        <div className="mt-5"><GoldButton to="/book" search={{ service: s.id }} variant="ghost">Book This</GoldButton></div>
      </div>
    </article>
  );
}

function Group({ id, title, items, after }: { id: string; title: string; items: ServiceItem[]; after?: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-40 border-b border-border py-16 md:py-24">
      <div className="container-ag">
        <h2 className="text-3xl md:text-5xl">{title}</h2>
        <div className="mt-10">
          {items.map((s) => <ServiceCard key={s.id} s={s} />)}
        </div>
        {after}
      </div>
    </section>
  );
}

function Services() {
  const retainers = byGroup("Retainer");
  return (
    <>
      <PageHero eyebrow="Services" title="Services"
        sub="A full-service media production company. Photography, video, editing, and marketing, from concept to final cut." />

      <nav aria-label="Service sections" className="sticky top-20 z-40 border-b border-gold/25 bg-background md:top-24">
        <div className="container-ag flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]">
          {serviceSections.map((s) => (
            <a key={s.id} href={s.id === "retainers" ? "#retainers" : `#${s.id}`}
              className="inline-flex min-h-11 shrink-0 items-center px-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground hover:text-gold">
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <Group id="photography" title="Photography" items={byGroup("Photography")} />
      <Group id="video" title="Video" items={byGroup("Video")} />
      <Group id="editing" title="Editing" items={byGroup("Editing")}
        after={<p className="mt-6 text-sm text-muted-foreground">Footage you already have, or footage we shoot. <span className="text-gold">Color grading is included.</span></p>} />
      <Group id="marketing" title="Marketing" items={byGroup("Marketing")}
        after={
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-foreground/85">Looking for ongoing content? See our monthly retainers.</p>
            <GoldButton to="/retainers" variant="ghost">View Retainers</GoldButton>
          </div>
        } />

      <section id="retainers" className="scroll-mt-40 border-b border-border py-16 md:py-24">
        <div className="container-ag">
          <h2 className="text-3xl md:text-5xl">Monthly Retainers</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {retainers.map((r) => (
              <Link key={r.id} to="/retainers" className="block border border-border bg-charcoal p-6 transition-colors hover:border-gold/60">
                <p className="eyebrow">{r.title.replace(" Retainer", "")}</p>
                <p className="mt-2 font-display text-3xl text-gold">{priceLabel(r.price)}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8"><GoldButton to="/retainers" variant="ghost">See Retainer Details</GoldButton></div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-ag">
          <p className="border-l-2 border-gold pl-4 text-sm text-muted-foreground">{pricingNote}</p>
          <div className="mt-10"><NowBooking /></div>
        </div>
      </section>

      <section className="letterbox border-t border-border py-24 md:py-32">
        <div className="container-ag">
          <h2 className="text-4xl md:text-6xl">Ready to tell your story?<br /><span className="text-gold">Let's make it happen.</span></h2>
          <div className="mt-10 flex flex-wrap gap-4">
            <GoldButton to="/book">Book a Shoot</GoldButton>
            <GoldButton to="/book" search={{ service: "custom" }} variant="ghost">Request a Custom Quote</GoldButton>
          </div>
        </div>
      </section>
    </>
  );
}
