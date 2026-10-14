import crest from "@/assets/logo-crest.png.asset.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import heroDesktop from "@/assets/hero-desktop-background.jpg.asset.json";
import heroMobile from "@/assets/hero-mobile-background.jpg.asset.json";
import { GoldButton, ContactForm, CategoryCard, NowBooking } from "@/components/site/parts";
import { Briefcase, Camera, Church, Clapperboard, Home as HomeIcon, Megaphone, Music, Scissors } from "lucide-react";
import { categories, categoryInfo, projects, servicesLine, photosForCategory, creditLine } from "@/lib/site";

const heroSub = "A full-service media production company. Photography, video, editing, and marketing, from concept to final cut.";

const whatWeDo = [
  { label: "Marketing & Media", hash: "marketing", Icon: Megaphone },
  { label: "Music Videos", hash: "music-video", Icon: Music },
  { label: "Corporate Video", hash: "corporate-video", Icon: Briefcase },
  { label: "Real Estate", hash: "real-estate-photo", Icon: HomeIcon },
  { label: "Cinema Photography & Videography", hash: "cinema-video", Icon: Clapperboard },
  { label: "Portraits, Family & Prom", hash: "portraits", Icon: Camera },
  { label: "Events & Worship", hash: "event-photo", Icon: Church },
  { label: "Editing", hash: "editing", Icon: Scissors },
];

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
  head: () => meta("Photography, Video & Marketing in Middle Georgia", heroSub),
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
          <picture className="block h-full w-full">
            <source media="(max-width: 767px)" srcSet={heroMobile.url} />
            <img src={heroDesktop.url} alt="Randy L. Jordan of Astrogomi Media Group" fetchPriority="high" className="h-full w-full object-cover object-center" />
          </picture>
        </div>
        <div className="container-ag home-hero-content relative z-10">
          <div className="fade-up home-hero-copy">
            <img src={crest.url} alt="Astrogomi Media Group crest" className="h-auto w-44 md:w-56" />
            <h1 className="eyebrow mt-6">Photography, Video &amp; Marketing in Middle Georgia</h1>
            <p className="mt-4 font-display text-4xl leading-tight md:text-5xl lg:text-6xl">
              We Create.<br /><span className="text-gold">We Tell Your Story.</span>
            </p>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground">
              {heroSub}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <GoldButton to="/work">Explore Our Work</GoldButton>
              <GoldButton to="/book" variant="ghost">Book a Shoot</GoldButton>
            </div>
            <p className="mt-8 text-xs tracking-wide text-muted-foreground">{creditLine}</p>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-border py-24 md:py-36">
        <div className="container-ag max-w-4xl">
          <div>
            <p className="eyebrow">Your Story. Our Lens.</p>
            <h2 className="mt-4 text-4xl md:text-6xl">Your Story.<br />Our Lens.</h2>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
              {servicesLine}
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We meet you where your story happens and turn those moments into something worth remembering.
            </p>
            <div className="mt-10"><GoldButton to="/about" variant="ghost">Discover Astrogomi</GoldButton></div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="border-t border-border py-24 md:py-32">
        <div className="container-ag">
          <p className="eyebrow">What We Do</p>
          <h2 className="mt-4 text-4xl md:text-6xl">What We Do</h2>
          <div className="mt-14 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {whatWeDo.map(({ label, hash, Icon }) => (
              <Link key={label} to="/services" hash={hash}
                className="group flex min-h-40 min-w-0 flex-col justify-between border border-border bg-charcoal p-5 transition-colors hover:border-gold/60 md:min-h-52 md:p-7">
                <Icon className="h-8 w-8 text-gold md:h-10 md:w-10" strokeWidth={1.25} aria-hidden="true" />
                <span className="mt-6 font-display text-base leading-snug transition-colors group-hover:text-gold md:text-xl">{label}</span>
              </Link>
            ))}
          </div>
          <div className="mt-10"><GoldButton to="/services" variant="ghost">See All Services</GoldButton></div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="border-t border-border bg-charcoal py-24 md:py-32">
        <div className="container-ag">
          <p className="eyebrow">Our Work</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Four focuses. One story.</h2>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {categories.map((c) => {
              const photo = photosForCategory(c)[0];
              return (
                <CategoryCard key={c} name={c} no={categoryInfo[c].no} description={categoryInfo[c].description}
                  cover={photo?.src ?? projects.find((p) => p.categories.includes(c) && p.cover)?.cover}
                  coverAlt={photo?.alt} preserveAspectRatio={!!photo} embeddedTitle={photo?.embeddedTitle} watermark={photo?.watermark} setting={photo?.caption.split(" | ").at(-1)} />
              );
            })}
          </div>
          <div className="mt-10"><NowBooking /></div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-t border-border py-24 md:py-32">
        <div className="container-ag">
          <p className="eyebrow">Behind the Scenes</p>
          <h2 className="mt-4 text-4xl md:text-6xl">From Concept to Final Cut</h2>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((s, i) => (
              <li key={s.title} className="min-w-0 border-t border-gold/50 pt-6">
                <span className="font-display text-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12"><GoldButton to="/book">Start Your Project</GoldButton></div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="border-t border-border bg-charcoal py-20 md:py-24">
        <div className="container-ag">
          <p className="eyebrow">Who We Serve</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {whoWeServe.map((w) => (
              <li key={w} className="min-w-0 border border-border px-5 py-6 text-center font-display text-base md:text-lg">{w}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* WE COME TO YOU */}
      <section className="letterbox border-t border-border py-28 md:py-40">
        <div className="container-ag max-w-4xl text-center">
          <p className="eyebrow">We Come To You</p>
          <h2 className="mt-6 text-4xl md:text-6xl">Your Location.<br />Your Story.<br /><span className="text-gold">Our Production.</span></h2>
          <p className="mt-8 text-xl text-foreground/90">You don't always have to come to us. Sometimes, we come to you.</p>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Whether it's your church, event venue, home, or a favorite outdoor spot, Astrogomi Media Group can bring the camera and production experience to where your story is happening.
          </p>
          <div className="mt-10"><GoldButton to="/contact">Plan Your Project</GoldButton></div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-t border-border py-24 md:py-32">
        <div className="container-ag grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Let's create something worth remembering.</h2>
            <p className="mt-6 text-muted-foreground">Have a moment to capture or a story to tell? Let's talk.</p>
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
