import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import heroHome from "@/assets/hero-home.jpg";
import randy from "@/assets/randy.jpg";
import reLiving from "@/assets/re-living.jpg";
import reKitchen from "@/assets/re-kitchen.jpg";
import reBedroom from "@/assets/re-bedroom.jpg";
import reExterior from "@/assets/re-exterior.jpg";
import reBath from "@/assets/re-bath.jpg";
import portrait1 from "@/assets/portrait-1.jpg";
import portrait2 from "@/assets/portrait-2.jpg";
import portrait3 from "@/assets/portrait-3.jpg";
import portrait4 from "@/assets/portrait-4.jpg";
import portrait5 from "@/assets/portrait-5.jpg";
import video1 from "@/assets/video-1.jpg";
import video2 from "@/assets/video-2.jpg";
import video3 from "@/assets/video-3.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Randy Jordan Photography — Real Estate & Portraits, Macon GA" },
      { name: "description", content: "Cinematic real estate photography, video, and portraits in Macon, Georgia. Wide, true-to-life visuals that help listings sell and people shine." },
      { property: "og:title", content: "Randy Jordan Photography" },
      { property: "og:description", content: "Cinematic visuals that make properties and people unforgettable." },
      { property: "og:image", content: heroHome },
      { name: "twitter:image", content: heroHome },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "Work", href: "#real-estate" },
  { label: "Portraits", href: "#portraits" },
  { label: "Video", href: "#video" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const RE_PROJECTS = [
  { img: reLiving, title: "North Macon Modern", note: "Light & space" },
  { img: reKitchen, title: "Vineville Renovation", note: "Lines & detail" },
  { img: reExterior, title: "Riverside Ranch", note: "Twilight exterior" },
  { img: reBedroom, title: "Ingleside Estate", note: "Soft morning light" },
  { img: reBath, title: "Shirley Hills Retreat", note: "Quiet luxury" },
  { img: heroHome, title: "Lake Tobesofkee Build", note: "Cinematic dusk" },
];

const PORTRAITS = [
  { img: portrait1, label: "Outdoor Portrait", tall: true },
  { img: portrait2, label: "Family Session", tall: false },
  { img: portrait3, label: "Studio Portrait", tall: true },
  { img: portrait4, label: "Lifestyle Session", tall: false },
  { img: portrait5, label: "Senior Portrait", tall: true },
];

const VIDEOS = [
  { img: video1, title: "Modern Townhome Walkthrough", length: "1:42" },
  { img: video2, title: "Luxury Listing Teaser", length: "0:48" },
  { img: video3, title: "Golden Hour Lifestyle Reel", length: "0:30" },
];

const PACKAGES = [
  {
    name: "Standard Listing",
    price: "From $275",
    desc: "Built for everyday MLS listings that still need to look sharp.",
    points: ["20–25 interior & exterior photos", "Color correction + vertical alignment", "24–48 hour delivery", "Online gallery + MLS-ready files"],
  },
  {
    name: "Premium Listing",
    price: "From $495",
    desc: "For agents and homeowners selling in the $400k–$2M+ range.",
    points: ["30–40 photos w/ detail + neighborhood", "Advanced cinematic color grading", "Twilight exterior add-on available", "Optional walkthrough video"],
    featured: true,
  },
  {
    name: "Portrait Session",
    price: "From $225",
    desc: "Natural, true-to-life portraits — individuals, couples, families.",
    points: ["1–2 hour on-location session", "10–20 fully edited images", "Private online gallery", "Print-release included"],
  },
];

const STEPS = [
  { n: "01", title: "Schedule", body: "Send property or session details and pick a date that works." },
  { n: "02", title: "Shoot Day", body: "I arrive on time, walk the space, and confirm the key shots." },
  { n: "03", title: "Editing", body: "Color grading, cleanup, and selecting the strongest frames." },
  { n: "04", title: "Delivery", body: "Online gallery delivered in 24–72 hours, MLS-ready." },
  { n: "05", title: "Share & Close", body: "Use the images and video across MLS, social, and marketing." },
];

const TESTIMONIALS = [
  { q: "Randy's photos made my listing feel like a magazine spread — under contract in nine days.", n: "Alicia M.", r: "Realtor, Macon" },
  { q: "He showed up early, was easy to work with, and the turnaround was unreal. Booking him for every property going forward.", n: "Devon R.", r: "Investor" },
  { q: "Our family portraits actually look like us — relaxed, real, and beautifully edited.", n: "The Carters", r: "Homeowners" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <RealEstate />
      <Portraits />
      <Video />
      <Services />
      <Process />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="container-rj flex h-16 items-center justify-between text-ink-foreground">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold tracking-wide">
          <span className="inline-block h-2 w-2 rounded-full bg-teal" />
          RANDY JORDAN
          <span className="hidden text-xs font-medium tracking-[0.3em] text-white/50 sm:inline">PHOTOGRAPHY</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-white/75 transition-colors hover:text-white">
              {n.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-teal-foreground transition-all hover:brightness-110"
          >
            Book a Shoot
          </a>
        </nav>
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-md p-2 text-white/80 hover:text-white"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <><path d="M4 7h16" /><path d="M4 17h16" /></>}
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-ink md:hidden">
          <div className="container-rj flex flex-col py-4 text-ink-foreground">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 text-sm text-white/80">
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-teal px-4 py-2 text-center text-sm font-semibold text-teal-foreground">
              Book a Shoot
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full overflow-hidden bg-ink">
      <img
        src={heroHome}
        alt="Twilight exterior of a modern luxury home"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />

      <div className="container-rj relative flex min-h-[100svh] flex-col justify-end pb-20 pt-32 text-ink-foreground">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5 text-teal">Macon, Georgia · Est. real estate + portrait media</p>
          <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Real Estate & Portrait <br />
            <span className="text-teal">Photography</span> in Macon, GA
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/75 sm:text-lg">
            Cinematic visuals that make properties and people unforgettable. Real estate photography, videography, portrait work, and color grading — built to help listings stand out, attract more buyers, and build a stronger brand.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-teal-foreground shadow-elegant transition-all hover:brightness-110"
            >
              Book a Shoot
            </a>
            <a
              href="#real-estate"
              className="rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              View Portfolio →
            </a>
          </div>
        </div>

        <div className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/10 pt-6 text-xs text-white/60 sm:text-sm">
          <div><span className="block font-display text-2xl text-white">24–72h</span>Turnaround</div>
          <div><span className="block font-display text-2xl text-white">400k–2M+</span>Listings served</div>
          <div><span className="block font-display text-2xl text-white">Macon, GA</span>+ surrounding</div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-background py-24 sm:py-32">
      <div className="container-rj grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div className="relative">
          <div className="relative overflow-hidden rounded-sm">
            <img src={randy} alt="Randy Jordan" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-teal/60 sm:block" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="eyebrow mb-4">Meet Randy Jordan</p>
          <h2 className="font-display text-4xl uppercase leading-[1.05] sm:text-5xl md:text-6xl">
            A real estate photographer with a business mind and a cinematic eye.
          </h2>
          <p className="mt-6 text-base text-muted-foreground sm:text-lg">
            Based in Macon, Georgia. I'm a real estate photographer and videographer with a background in real estate, insurance, and finance. I shoot realistic, true-to-life images with cinematic color grading — built for agents, investors, and homeowners who want their properties presented at a higher level, especially in the $400k–$2M+ range.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Photo, video, and pro color grading under one roof",
              "Understands real estate — and what buyers actually look for",
              "Reliable, punctual, and fast on turnaround",
              "Honest, true-to-life color over over-edited fakery",
            ].map((p) => (
              <li key={p} className="flex gap-3 text-sm text-foreground/85">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a href="#contact" className="text-sm font-semibold text-teal hover:underline">Book your session →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display text-4xl uppercase leading-[1.05] sm:text-5xl md:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-base text-muted-foreground sm:text-lg">{sub}</p>}
    </div>
  );
}

function RealEstate() {
  return (
    <section id="real-estate" className="bg-ink py-24 text-ink-foreground sm:py-32">
      <div className="container-rj">
        <SectionHeader
          eyebrow="Real Estate Photography"
          title="Wide, clean, true-to-life — built to move listings."
          sub="Interiors that show the real space. Exteriors at twilight and golden hour when the light is right. Verticals straight, colors honest, and detail where it counts."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {RE_PROJECTS.map((p, i) => (
            <a
              key={p.title}
              href="#contact"
              className={`group relative block overflow-hidden rounded-sm bg-white/5 ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={p.img}
                alt={p.title}
                width={1280}
                height={896}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full" : "aspect-[4/3]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-90" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-teal">{p.note}</p>
                  <h3 className="font-display text-xl uppercase">{p.title}</h3>
                </div>
                <span className="translate-x-1 text-sm text-white/70 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100">View →</span>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href="#contact" className="text-sm font-semibold text-teal hover:underline">Request a property quote →</a>
        </div>
      </div>
    </section>
  );
}

function Portraits() {
  return (
    <section id="portraits" className="bg-background py-24 sm:py-32">
      <div className="container-rj">
        <SectionHeader
          eyebrow="Portraits & Real-Life Moments"
          title="Portraits & real-life moments, honestly captured."
          sub="Natural, realistic portrait work and lifestyle scenes — individuals, couples, and families. An eye for people, expressions, and authentic storytelling."
        />
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {PORTRAITS.map((p) => (
            <a key={p.label} href="#contact" className="group relative block overflow-hidden rounded-sm break-inside-avoid">
              <img
                src={p.img}
                alt={p.label}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-teal">{p.label}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-10">
          <a href="#contact" className="text-sm font-semibold text-teal hover:underline">Book a portrait session →</a>
        </div>
      </div>
    </section>
  );
}

function Video() {
  return (
    <section id="video" className="relative overflow-hidden bg-ink py-24 text-ink-foreground sm:py-32">
      <div className="container-rj">
        <SectionHeader
          eyebrow="Cinematic Real Estate Media"
          title="Walkthroughs, reels, and listing films."
          sub="Cinematic walkthrough videos, short-form reels for social, and listing teasers built to scroll-stop. Drone footage and branded listing films are rolling out as the brand grows."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {VIDEOS.map((v) => (
            <div key={v.title} className="group relative overflow-hidden rounded-sm bg-white/5">
              <img src={v.img} alt={v.title} width={1280} height={720} loading="lazy" className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-teal/90 text-teal-foreground shadow-elegant transition-transform group-hover:scale-110">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <h3 className="font-display text-base uppercase">{v.title}</h3>
                <span className="rounded-sm bg-black/50 px-2 py-0.5 text-xs text-white/80">{v.length}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-background py-24 sm:py-32">
      <div className="container-rj">
        <SectionHeader
          eyebrow="Services & Pricing Overview"
          title="Packages built for real listings & real people."
          sub="Final pricing varies by property size and deliverables. Below is the structure — custom packages are available for agents with multiple listings or investors with portfolios."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-sm border p-7 transition-all ${
                p.featured
                  ? "border-teal bg-ink text-ink-foreground shadow-elegant"
                  : "border-border bg-card text-card-foreground hover:border-foreground/30"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-teal px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-teal-foreground">
                  Most Booked
                </span>
              )}
              <h3 className="font-display text-2xl uppercase">{p.name}</h3>
              <p className={`mt-1 font-display text-3xl ${p.featured ? "text-teal" : "text-foreground"}`}>{p.price}</p>
              <p className={`mt-3 text-sm ${p.featured ? "text-white/70" : "text-muted-foreground"}`}>{p.desc}</p>
              <ul className="mt-6 space-y-3 text-sm">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                    <span className={p.featured ? "text-white/85" : "text-foreground/85"}>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex items-center justify-center">
          <a href="#contact" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ink-foreground transition-all hover:bg-ink/90">
            Request Custom Quote →
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="bg-muted py-24 sm:py-32">
      <div className="container-rj">
        <SectionHeader eyebrow="How It Works" title="Clear, calm, and quick from inquiry to delivery." />
        <div className="grid gap-5 md:grid-cols-5">
          {STEPS.map((s) => (
            <div key={s.n} className="relative rounded-sm border border-border bg-card p-6">
              <span className="font-display text-3xl text-teal">{s.n}</span>
              <h3 className="mt-3 font-display text-lg uppercase">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="container-rj">
        <SectionHeader eyebrow="Client Feedback" title="Trusted by agents, investors, and homeowners." />
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.n} className="relative rounded-sm border border-border bg-card p-8 shadow-card">
              <span className="absolute -top-4 left-6 grid h-8 w-8 place-items-center rounded-full bg-teal font-display text-teal-foreground">"</span>
              <blockquote className="text-base leading-relaxed text-foreground/85">{t.q}</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4 text-sm">
                <span className="block font-semibold">{t.n}</span>
                <span className="text-muted-foreground">{t.r}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="relative bg-ink py-24 text-ink-foreground sm:py-32">
      <div className="container-rj grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-3">Book a Shoot</p>
          <h2 className="font-display text-4xl uppercase leading-[1.05] sm:text-5xl md:text-6xl">
            Tell me about your property or session.
          </h2>
          <p className="mt-5 text-base text-white/70">
            I'll get back to you within 24 hours. Serving Macon, GA and surrounding areas — happy to travel for the right project.
          </p>
          <div className="mt-10 space-y-4 text-sm text-white/80">
            <div className="flex gap-3"><span className="text-teal">·</span> Macon, Georgia</div>
            <div className="flex gap-3"><span className="text-teal">·</span> hello@randyjordan.photo</div>
            <div className="flex gap-3"><span className="text-teal">·</span> (478) 555-0142</div>
          </div>
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="rounded-sm border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-8"
        >
          {submitted ? (
            <div className="grid place-items-center py-20 text-center">
              <h3 className="font-display text-2xl uppercase text-teal">Request received</h3>
              <p className="mt-2 max-w-sm text-sm text-white/70">Thanks — I'll reach out within 24 hours to lock in details.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Phone" name="phone" />
                <Select label="I am a" name="role" options={["Homeowner", "Realtor", "Investor", "Other"]} />
              </div>
              <Select label="Service type" name="service" options={["Real Estate Photography", "Real Estate Photo + Video", "Portrait Session", "Other"]} />
              <Field label="Property address or shoot location" name="address" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Ideal date(s)" name="date" placeholder="e.g. next Tue–Thu AM" />
                <Field label="Budget range (optional)" name="budget" placeholder="$ —" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">Project details</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full rounded-sm border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
                  placeholder="Square footage, vibe, deadlines, anything I should know."
                />
              </div>
              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-teal px-6 py-3 text-sm font-semibold text-teal-foreground shadow-elegant transition-all hover:brightness-110"
              >
                Submit Request
              </button>
              <p className="text-center text-xs text-white/45">Serving Macon, GA & surrounding areas.</p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">{label}{required && <span className="text-teal"> *</span>}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-sm border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
      />
    </div>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">{label}</label>
      <select
        name={name}
        defaultValue=""
        className="w-full rounded-sm border border-white/15 bg-white/[0.04] px-3 py-2.5 text-sm text-white focus:border-teal focus:outline-none focus:ring-1 focus:ring-teal"
      >
        <option value="" disabled className="bg-ink">Select…</option>
        {options.map((o) => <option key={o} value={o} className="bg-ink">{o}</option>)}
      </select>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink text-ink-foreground">
      <div className="container-rj grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold tracking-wide">
            <span className="inline-block h-2 w-2 rounded-full bg-teal" />
            RANDY JORDAN PHOTOGRAPHY
          </div>
          <p className="mt-3 max-w-sm text-sm text-white/55">
            Building a full-service real estate media brand focused on cinematic visuals and real-world results.
          </p>
          <p className="mt-4 text-xs text-white/40">Macon, Georgia</p>
        </div>
        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-white/40">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#top" className="text-white/75 hover:text-teal">Home</a></li>
            <li><a href="#real-estate" className="text-white/75 hover:text-teal">Portfolio</a></li>
            <li><a href="#services" className="text-white/75 hover:text-teal">Services</a></li>
            <li><a href="#contact" className="text-white/75 hover:text-teal">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-white/40">Connect</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="text-white/75 hover:text-teal">Instagram</a></li>
            <li><a href="#" className="text-white/75 hover:text-teal">Facebook</a></li>
            <li><a href="#" className="text-white/75 hover:text-teal">YouTube</a></li>
            <li><a href="#" className="text-white/75 hover:text-teal">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-rj flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Randy Jordan Photography. All rights reserved.</span>
          <span>Cinematic real estate & portrait media · Macon, GA</span>
        </div>
      </div>
    </footer>
  );
}
