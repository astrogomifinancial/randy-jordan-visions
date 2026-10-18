import { createFileRoute } from "@tanstack/react-router";
import { PageHero, GoldButton, NowBooking } from "@/components/site/parts";
import { priceLabel, serviceCatalog, sessionPackages, type ServiceGroup, type ServiceItem, type Wardrobes } from "@/lib/booking-pricing";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { PricingGuide } from "@/components/site/pricing-guide";
import { Plus } from "lucide-react";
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
    <Accordion type="single" collapsible>
      <AccordionItem value={s.id} id={s.id} className="min-w-0 scroll-mt-44 border-gold/25">
        <AccordionTrigger aria-label={`Details: ${s.title}`} className="group gap-6 py-8 font-sans hover:no-underline [&>svg]:hidden">
          <span className="min-w-0"><span className="block font-display text-2xl uppercase leading-snug md:text-3xl">{s.title}</span>
            {s.blurb && <span className="mt-3 block text-sm font-normal leading-relaxed text-muted-foreground">{s.blurb}</span>}
          </span>
          <span className="flex shrink-0 items-center gap-2 text-xs font-normal text-muted-foreground">Details<Plus className="h-4 w-4 text-gold transition-transform group-data-[state=open]:rotate-45" /></span>
        </AccordionTrigger>
        <AccordionContent className="pb-8">
          {s.kind === "session" && <ul className="space-y-3 text-sm text-muted-foreground">
            {([1, 2, 3] as Wardrobes[]).map((w) => <li key={w} className="flex flex-wrap justify-between gap-3 border-b border-border pb-3"><span>{w} wardrobe{w > 1 ? "s" : ""} · {sessionPackages[w].duration} · {sessionPackages[w].photos} edited photos</span><span className="text-gold">${sessionPackages[w].price}</span></li>)}
          </ul>}
          {s.includes && <ul className="space-y-2 text-sm text-muted-foreground">{s.includes.map((i) => <li key={i}>· {i}</li>)}</ul>}
          {s.group === "Editing" && <p className="mt-3 text-sm text-muted-foreground">Color grading is included.</p>}
          <p className="mt-5 text-sm font-normal text-gold">{s.price.type === "custom" ? "Custom quote" : priceLabel(s.price).replace(/^From /, "Starting at ").replace(/^\$/, "Starting at $")}</p>
          <p className="mt-3 text-xs text-muted-foreground">All prices are starting prices. Final quotes are confirmed after your request.</p>
          <div className="mt-5"><GoldButton to="/book" search={{ service: s.id }} variant="ghost">Book This</GoldButton></div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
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
          <div className="mt-10">{retainers.map((r) => <ServiceCard key={r.id} s={r} />)}</div>
          <div className="mt-8"><GoldButton to="/retainers" variant="ghost">See Retainer Details</GoldButton></div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-ag">
          <PricingGuide />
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
