import crest from "@/assets/logo-crest.png.asset.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroDesktop from "@/assets/hero-desktop-background.jpg.asset.json";
import heroMobile from "@/assets/hero-mobile-background.jpg.asset.json";
import { GoldButton, ContactForm } from "@/components/site/parts";
import { Feature } from "@/components/site/Feature";
import { chapters } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/")({
  head: () => meta("We Create. We Tell Your Story.", "Astrogomi Media Group is a visual storytelling and media production company — photography, videography, cinematography and film, brought to your location."),
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="home-hero relative overflow-hidden">
        <picture className="absolute inset-0">
          <source media="(max-width: 767px)" srcSet={heroMobile.url} />
          <img src={heroDesktop.url} alt="Randy L. Jordan of Astrogomi Media Group" fetchPriority="high" className="h-full w-full object-cover object-center" />
        </picture>
        <div className="container-ag home-hero-content relative z-10">
          <div className="fade-up home-hero-copy">
            <img src={crest.url} alt="Astrogomi Media Group crest" className="h-auto w-44 md:w-56" />
            <ul className="hero-services mt-5 text-xs font-semibold text-gold" aria-label="Our services">
              {["Photography", "Videography", "Cinematography", "Film"].map((service) => <li key={service}>{service}</li>)}
            </ul>
            <h1 className="mt-6 text-4xl leading-tight md:text-5xl lg:text-6xl">
              We Create.<br /><span className="text-gold">We Tell Your Story.</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg text-muted-foreground">
              From real moments to cinematic productions, Astrogomi Media Group brings your story to life wherever it needs to be told.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <GoldButton to="/work">Explore Our Work</GoldButton>
              <GoldButton to="/contact" variant="ghost">Start Your Project</GoldButton>
            </div>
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
              Astrogomi Media Group creates powerful visual experiences through photography, videography, cinematography, and film.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From intimate family moments to weddings, businesses, real estate, automotive projects, and full cinematic productions, we meet you where your story happens and turn those moments into something worth remembering.
            </p>
            <div className="mt-10"><GoldButton to="/about" variant="ghost">Discover Astrogomi</GoldButton></div>
          </div>
        </div>
      </section>

      {/* CHAPTERS */}
      <section className="border-t border-border bg-charcoal py-24 md:py-32">
        <div className="container-ag">
          <p className="eyebrow">What We Create</p>
          <h2 className="mt-4 text-4xl md:text-6xl">Four chapters. One story.</h2>
          <div className="mt-16 divide-y divide-border border-y border-border">
            {chapters.map((c) => (
              <Link key={c.no} to="/work" search={{ c: c.filter }}
                className="chapter-row group grid gap-5 py-10 transition-colors hover:bg-background/40 md:px-4">
                <span className="font-display text-gold">{c.no}</span>
                <h3 className="chapter-title min-w-0 text-3xl transition-colors group-hover:text-gold">{c.title}</h3>
                <div className="min-w-0">
                  <p className="font-script text-3xl text-gold">{c.line}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{c.items.join(" · ")}</p>
                </div>
                <span className="chapter-cta text-xs font-bold uppercase text-foreground/70 group-hover:text-gold">
                  {c.cta} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WE COME TO YOU */}
      <section className="letterbox border-t border-border py-28 md:py-40">
        <div className="container-ag max-w-4xl text-center">
          <p className="eyebrow">We Come To You</p>
          <h2 className="mt-6 text-4xl md:text-6xl">Your Location.<br />Your Story.<br /><span className="text-gold">Our Production.</span></h2>
          <p className="mt-8 text-xl text-foreground/90">You don't always have to come to us. Sometimes, we come to you.</p>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Whether it's your home, wedding venue, business, church, property, event, city, outdoor location, or film set, Astrogomi Media Group can bring the camera and production experience to where your story is happening.
          </p>
          <div className="mt-10"><GoldButton to="/contact">Plan Your Project</GoldButton></div>
        </div>
      </section>

      <Feature eyebrow="Families" title="The moments you'll want to remember." shots={["Family — outdoor session", "Children", "Generations"]}
        items={["Connection", "Personality", "Children", "Parents", "Generations", "Real moments", "Outdoor sessions", "Indoor sessions"]}
        cta="View Families" ctaTo="/work">
        Not posed portraits — the way your family actually feels together.
      </Feature>
      <Feature flip eyebrow="Weddings" title={<>More than a wedding.<br />A story worth remembering.</>} shots={["Wedding film still", "Couple", "Details"]}
        items={["Couples", "Ceremony", "Reception", "Details", "Emotion", "Family", "Bridal portraits", "Cinematic moments"]}
        cta="Explore Weddings">
        Photography and film, side by side.
      </Feature>
      <Feature eyebrow="Nature & Outdoor" title="No studio required." shots={["Landscape", "Outdoor portrait", "Natural light"]}
        items={["Landscapes", "Outdoor portraits", "Natural light", "Adventure", "Lifestyle", "Environmental storytelling"]} cta="View Nature" />
      <Feature flip eyebrow="Real Estate" title={<>Show the property.<br />Sell the story.</>} shots={["Property — exterior", "Interior", "Aerial / tour"]}
        items={["Real Estate Photography", "Property Video", "Cinematic Property Tours", "Agent Branding", "Social Media Content", "Property Promotional Videos"]}
        cta="Real Estate Media" />
      <Feature eyebrow="Automotive" title="Machines have stories too." shots={["Rolling shot", "Detail", "Car meet"]}
        items={["Dramatic lighting", "Detail shots", "Rolling shots", "Environmental portraits", "Car meets", "Automotive video"]} cta="View Automotive" />

      {/* FILM TEASER */}
      <section className="border-t border-border bg-charcoal py-28 md:py-40">
        <div className="container-ag grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">Filmmaking</p>
            <h2 className="mt-4 text-5xl md:text-7xl">Have a story?<br /><span className="text-gold">Let's shoot it.</span></h2>
          </div>
          <div>
            <p className="text-muted-foreground leading-relaxed">From concept through visual execution — cinematography, camera operation, and location production for short films, music videos, commercials, and narrative projects.</p>
            <div className="mt-8"><GoldButton to="/film">Let's Make a Film</GoldButton></div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-t border-border py-24 md:py-32">
        <div className="container-ag grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 text-4xl md:text-5xl">Let's create something worth remembering.</h2>
            <p className="mt-6 text-muted-foreground">Have a moment to capture? A story to tell? A brand to build? A film to make? Let's talk.</p>
          </div>
          <div className="lg:col-span-7"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
