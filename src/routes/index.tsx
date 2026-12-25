import crest from "@/assets/logo-crest.png.asset.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import heroDesktop from "@/assets/hero-desktop-background.jpg.asset.json";
import heroMobile from "@/assets/hero-mobile-background.jpg.asset.json";
import heroDesktopAvif from "@/assets/optimized/hero-desktop-background.avif";
import heroMobileAvif from "@/assets/optimized/hero-mobile-background.avif";
import crestAvif from "@/assets/optimized/logo-crest.avif";
import { GoldButton, ContactForm } from "@/components/site/parts";
import { Reveal, WordLines, Ticker, Magnetic, WorkStrip, ServiceTiles, StickyBook, Testimonials, BeforeAfter } from "@/components/site/motion";
import { PricingGuide } from "@/components/site/pricing-guide";
import { creditLine, categories } from "@/lib/site";

const heroSub = "Photography. Video. Editing. Marketing. Middle Georgia.";

// Supply a showreel file to switch the hero from photo to muted looping video.
const showreel: { src: string; type: string } | null = null;

const processSteps = [
  { title: "Concept & Strategy", text: "We shape the idea and the goal." },
  { title: "Pre-Production", text: "Planning, locations, and shot lists." },
  { title: "Production", text: "Photo and cinema shoots." },
  { title: "Post-Production", text: "Editing, color grading, and sound." },
  { title: "Delivery & Marketing", text: "Your content, ready to publish and promote." },
];

const whoWeServe = ["Individuals & Families", "Businesses & Brands", "Real Estate Professionals", "Artists & Ministries"];
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/")({
  head: () => ({
    ...meta("Photography, Video & Marketing in Middle Georgia", "A full-service media production company. Photography, video, editing, and marketing, from concept to final cut."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "LocalBusiness", name: "Astrogomi Media Group", alternateName: "AMG", url: "https://astrogomimedia.com", telephone: "+1-478-578-4072", email: "AstrogomiMedia@gmail.com", areaServed: "Middle Georgia" }) }],
  }),
  component: Home,
});

function useHeroParallax() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const h = el.parentElement?.offsetHeight ?? 800;
      const y = Math.min(window.scrollY, h);
      const mobile = window.innerWidth < 768;
      const p = y / h;
      el.style.transform = `translate3d(0, ${y * (mobile ? 0.15 : 0.35)}px, 0) scale(${1 + p * (mobile ? 0.04 : 0.08)})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);
  return ref;
}

function Home() {
  const parallax = useHeroParallax();
  return (
    <>
      {/* HERO */}
      <section className="home-hero relative overflow-hidden">
        <div ref={parallax} className="hero-parallax absolute inset-x-0 top-0">
          {showreel ? (
            <video src={showreel.src} poster={heroDesktop.url} autoPlay muted loop playsInline className="h-full w-full object-cover object-center" />
          ) : (
            <picture className="block h-full w-full">
              <source media="(max-width: 767px)" type="image/avif" srcSet={heroMobileAvif} />
              <source media="(max-width: 767px)" srcSet={heroMobile.url} />
              <source type="image/avif" srcSet={heroDesktopAvif} />
              <img src={heroDesktop.url} alt="Randy L. Jordan of Astrogomi Media Group" fetchPriority="high" className="h-full w-full object-cover object-center" />
            </picture>
          )}
        </div>
        <div className="container-ag home-hero-content relative z-10">
          <div className="home-hero-copy">
            <picture className="contents"><source className="hidden" type="image/avif" srcSet={crestAvif} /><img src={crest.url} alt="Astrogomi Media Group crest" width={480} height={330} className="crest-glow h-auto w-44 md:w-56" /></picture>
            <h1 className="mt-8 font-head text-6xl uppercase leading-[0.95] tracking-tight md:text-8xl lg:text-9xl">
              <WordLines lines={[<>We Create.</>, <>We Tell <em className="font-accent lowercase italic text-gold">your</em> Story.</>]} />
            </h1>
            <p className="mt-6 max-w-lg text-sm font-semibold uppercase tracking-[0.24em] text-foreground/80">
              {heroSub}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Magnetic><span data-cursor="book"><GoldButton to="/book">Book a Shoot</GoldButton></span></Magnetic>
              <Magnetic><GoldButton to="/work" variant="ghost">See the Work</GoldButton></Magnetic>
            </div>
            <p className="mt-8 text-xs tracking-wide text-muted-foreground">{creditLine}</p>
          </div>
        </div>
      </section>

      <Ticker />

      {/* INTRO */}
      <section className="py-24 md:py-36">
        <div className="container-ag max-w-4xl">
          <Reveal>
            <p className="eyebrow">Astrogomi Media Group (AMG)</p>
            <h2 className="mt-4 font-head text-5xl uppercase leading-none md:text-7xl">Your story.<br />Our lens.</h2>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Events. Worship. Portraits. Real estate. Music videos. If it has a story, we shoot it.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              We meet you where your story happens and turn those moments into something worth remembering.
            </p>
            <div className="mt-10"><Magnetic><GoldButton to="/about" variant="ghost">Discover AMG</GoldButton></Magnetic></div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES: big stacked rows */}
      <section className="border-t border-gold/25 py-24 md:py-32">
        <div className="container-ag">
          <Reveal>
            <p className="eyebrow">What We Do</p>
            <h2 className="mt-4 font-head text-5xl uppercase leading-none md:text-7xl">What We Do</h2>
            <p className="mt-6 max-w-xl text-muted-foreground">Find what fits. We'll take it from there.</p>
          </Reveal>
          <div className="mt-14"><ServiceTiles /></div>
          <div className="mt-10"><PricingGuide full /></div>
        </div>
      </section>

      {/* NOW BOOKING BAND */}
      <section className="border-y border-gold/40 bg-royal py-10">
        <div className="container-ag flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Now Booking</p>
            <p className="mt-2 font-head text-2xl uppercase tracking-wide md:text-3xl">Weddings. Family sessions. Real estate.</p>
            {/* Next open date: [NEXT OPEN DATE: ADD] — show "Dates are filling. Book yours." only when true. */}
          </div>
          <Magnetic><GoldButton to="/book">Book Yours</GoldButton></Magnetic>
        </div>
      </section>

      {/* WORK: horizontal strip (desktop) / vertical stack (mobile) */}
      <section className="py-24 md:py-0">
        <div className="container-ag md:px-0 md:py-24">
          <Reveal className="md:px-10">
            <p className="eyebrow">Our Work</p>
            <h2 className="mt-4 font-head text-5xl uppercase leading-none md:text-7xl">Featured Work</h2>
          </Reveal>
          <div className="mt-14"><WorkStrip /></div>
          <nav aria-label="Portfolio categories" className="mt-10 flex flex-wrap gap-x-8 gap-y-4 md:px-10">{categories.map((c) => <Link key={c} to="/work" search={{ c }} className="text-sm text-muted-foreground hover:text-gold">{c}</Link>)}</nav>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-t border-border py-24 md:py-32">
        <div className="container-ag">
          <Reveal>
            <p className="eyebrow">Behind the Scenes</p>
            <h2 className="mt-4 font-head text-5xl uppercase leading-none md:text-7xl">Concept to <em className="font-accent lowercase italic text-gold">final cut</em>.</h2>
          </Reveal>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <li className="min-w-0 border-t border-gold/50 pt-6">
                  <span className="font-head text-2xl text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-head text-lg uppercase tracking-wide">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-12"><Magnetic><GoldButton to="/book">Start Your Project</GoldButton></Magnetic></div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="border-t border-border bg-charcoal py-20 md:py-24">
        <div className="container-ag">
          <Reveal>
            <p className="eyebrow">Who We Serve</p>
            <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {whoWeServe.map((w) => (
                <li key={w} className="min-w-0 border border-border px-5 py-6 text-center font-head text-base uppercase tracking-wide md:text-lg">{w}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* WE COME TO YOU */}
      <section className="border-t border-border py-28 md:py-40">
        <div className="container-ag max-w-4xl">
          <Reveal>
            <p className="eyebrow">We Come To You</p>
            <h2 className="mt-6 font-head text-5xl uppercase leading-none md:text-7xl">Your location.<br />Your story.<br /><span className="text-gold">Our production.</span></h2>
            <p className="mt-8 max-w-2xl text-xl text-foreground/90">You don't always have to come to us. Sometimes, we come to you.</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Your church, your venue, your home, your favorite outdoor spot. We bring the camera and the production to where your story is happening.
            </p>
            <div className="mt-10"><Magnetic><GoldButton to="/contact" variant="ghost">Plan Your Project</GoldButton></Magnetic></div>
          </Reveal>
        </div>
      </section>

      {/* Hidden until Randy supplies real quotes / edit pairs */}
      <Testimonials quotes={[]} />
      <BeforeAfter pairs={[]} />

      {/* CONTACT */}
      <section className="border-t border-border py-24 md:py-32">
        <div className="container-ag grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 font-head text-5xl uppercase leading-none md:text-6xl">You've seen the work. Now put your name on it.</h2>
            <p className="mt-6 text-muted-foreground">Have a moment to capture or a story to tell? Let's talk.</p>
          </Reveal>
          <div className="lg:col-span-7"><ContactForm /></div>
        </div>
      </section>

      <StickyBook />
    </>
  );
}
