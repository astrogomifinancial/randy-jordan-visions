import { createFileRoute } from "@tanstack/react-router";
import { PageHero, GoldButton } from "@/components/site/parts";
import { priceLabel, pricingNote, retainerTerms, serviceCatalog } from "@/lib/booking-pricing";

const title = "Monthly Retainers | Astrogomi Media Group";
const description =
  "Monthly content retainers from Astrogomi Media Group in Middle Georgia. Starter, Growth, and Premium plans for ongoing photo and video.";

const steps = [
  { t: "Choose a plan", d: "Pick Starter, Growth, or Premium, or ask for a custom plan." },
  { t: "We plan your content", d: "We map out the month's shoots and posts with you." },
  { t: "We shoot and edit", d: "We capture and deliver finished photos and videos." },
  { t: "You post and grow", d: "You stay visible without chasing content." },
];

const faqs = [
  { q: "What's included?", a: "Each plan includes a set number of shoot sessions, edited short-form videos, and edited photos each month. Growth and Premium add planning and strategy." },
  { q: "Can I change plans?", a: "Yes. You can move up or down between plans after the 3-month minimum." },
  { q: "Do you travel?", a: "Yes, we come to you. Travel fees may apply beyond 30 miles." },
  { q: "How do we start?", a: "Pick a plan and send a booking request. We'll reply within 24 hours to set up your first month." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const Route = createFileRoute("/retainers")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(faqLd) }],
  }),
  component: Retainers,
});

function Retainers() {
  const plans = serviceCatalog.filter((s) => s.group === "Retainer");
  return (
    <>
      <PageHero eyebrow="Retainers" title="Monthly Retainers"
        sub="A monthly partnership that keeps your brand, church, or business visible without you chasing content." />
      <section className="py-16 md:py-24">
        <div className="container-ag">
          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((p) => (
              <article key={p.id} className={`relative flex min-w-0 flex-col border bg-charcoal p-8 md:p-10 ${p.popular ? "border-gold" : "border-border"}`}>
                {p.popular && <p className="eyebrow mb-5 w-fit border border-gold/50 px-3 py-2 text-gold">Most Popular</p>}
                <h2 className="font-display text-2xl">{p.title.replace(" Retainer", "")}</h2>
                <p className="mt-6 text-2xl font-normal text-gold">{priceLabel(p.price)}</p>
                {p.includes && (
                  <ul className="mt-6 space-y-2 text-sm text-foreground/85">
                    {p.includes.map((i) => <li key={i} className="flex gap-2"><span className="text-gold">—</span>{i}</li>)}
                  </ul>
                )}
                <div className="mt-auto pt-8"><GoldButton to="/book" search={{ service: p.id }} variant={p.popular ? undefined : "ghost"}>Book This</GoldButton></div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-foreground/85">{retainerTerms}</p>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="container-ag">
          <h2 className="text-3xl md:text-5xl">How It Works</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className="min-w-0 border border-border bg-charcoal p-6">
                <p className="font-display text-3xl text-gold">0{i + 1}</p>
                <h3 className="mt-3 font-display text-xl">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="container-ag max-w-3xl">
          <h2 className="text-3xl md:text-5xl">Questions</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-xl">
                  {f.q}<span className="text-gold transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-muted-foreground">{pricingNote}</p>
          <div className="mt-8"><GoldButton to="/book" search={{ service: "custom" }} variant="ghost">Ask About a Custom Plan</GoldButton></div>
        </div>
      </section>
    </>
  );
}
