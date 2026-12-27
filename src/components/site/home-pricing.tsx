import { Link } from "@tanstack/react-router";
import { GoldButton } from "@/components/site/parts";
import { Reveal } from "@/components/site/motion";
import { Photo } from "@/components/site/photo";
import { Watermark, protectImage } from "@/components/site/watermark";
import { getService, priceLabel, pricingNote, sessionPackages, type Wardrobes } from "@/lib/booking-pricing";
import { portfolioPhotos } from "@/lib/site";

/** Portraits and family sessions, with the three real session prices. */
export function PortraitFeature() {
  // Swap in a family session photo here once one is in the portfolio.
  const photo = portfolioPhotos.find((p) => p.src.includes("man-of-destiny"));
  return (
    <section className="glow-ember py-24 md:py-36">
      <div className="container-ag grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {photo && (
          <Reveal className="min-w-0 lg:col-span-5">
            <figure>
              <div className="relative shadow-[0_30px_90px_-20px_var(--ember)]">
                <Photo src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" {...protectImage} className="block h-auto w-full" />
                <Watermark />
              </div>
              <figcaption className="mt-4 text-xs text-muted-foreground">{photo.belowLabel ?? photo.caption}</figcaption>
            </figure>
          </Reveal>
        )}
        <Reveal className="min-w-0 lg:col-span-7">
          <p className="eyebrow">Portraits, Family &amp; Prom</p>
          <h2 className="mt-4 font-head text-6xl uppercase leading-none md:text-8xl">Your people.<br /><span className="text-gold">Big screen.</span></h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/85">
            Family, seniors, prom, or just you. Cinematic sessions in real locations, with color and light that feel like a movie.
          </p>
          <ul className="mt-10 divide-y divide-gold/25 border-y border-gold/25">
            {([1, 2, 3] as Wardrobes[]).map((w) => {
              const p = sessionPackages[w];
              return (
                <li key={w} className="flex items-center justify-between gap-4 py-5">
                  <span className="min-w-0">
                    <span className="block font-head text-xl uppercase tracking-wide">{w} wardrobe{w > 1 ? "s" : ""}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{p.duration} · {p.photos} edited photos</span>
                  </span>
                  <span className="font-head text-4xl text-gold md:text-5xl">${p.price}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-10"><GoldButton to="/book" search={{ service: "portraits" }}>Book a Session</GoldButton></div>
        </Reveal>
      </div>
    </section>
  );
}

const featuredIds = ["real-estate-photo", "event-photo", "real-estate-video", "worship-video", "music-video", "brand-launch"];

/** Prices come from serviceCatalog; edit them in src/lib/booking-pricing.ts. */
export function StartingPrices() {
  const items = featuredIds.flatMap((id) => getService(id) ?? []);
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="container-ag">
        <Reveal>
          <p className="eyebrow">Pricing</p>
          <h2 className="mt-4 font-head text-5xl uppercase leading-none md:text-7xl">Know before you book.</h2>
        </Reveal>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <li key={s.id} className="min-w-0">
              <Link to="/book" search={{ service: s.id }}
                className="glow-violet flex h-full flex-col border border-border p-7 transition-colors duration-300 hover:border-gold">
                <h3 className="font-head text-2xl uppercase">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
                <p className="mt-auto pt-6 text-xl font-semibold text-gold">{priceLabel(s.price)}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm text-muted-foreground">{pricingNote}</p>
        <div className="mt-8"><GoldButton to="/services" variant="ghost">See All Prices</GoldButton></div>
      </div>
    </section>
  );
}
