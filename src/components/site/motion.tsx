import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioPhotos, featuredPhotos } from "@/lib/site";
import { Watermark, protectImage } from "./watermark";


export const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Scroll reveal: masked line / clip-path wipe ---------- */
export function Reveal({ children, kind = "line", className, delay = 0 }: {
  children: ReactNode; kind?: "line" | "wipe"; className?: string; delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduceMotion()) { setOn(true); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={cn(kind === "line" ? "rv-line" : "rv-wipe", on && "rv-on", className)}>
      {children}
    </div>
  );
}

/* ---------- Word-by-word masked headline ---------- */
export function WordLines({ lines, className }: { lines: ReactNode[]; className?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (reduceMotion()) { setOn(true); return; }
    const t = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(t);
  }, []);
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden">
          <span className={cn("rv-word block", on && "rv-on")} style={{ transitionDelay: `${120 + i * 140}ms` }}>
            {l}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Ticker marquee ---------- */
const tickerItems = ["EVENTS", "WORSHIP", "PORTRAITS", "MUSIC VIDEOS", "REAL ESTATE", "CORPORATE", "COMMERCIALS", "EDITING", "MARKETING"];
export function Ticker() {
  const row = [...tickerItems, ...tickerItems];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-gold/25 bg-background py-4">
      <div className="ticker flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-head text-sm tracking-[0.3em] text-foreground/70">
            {t}<span className="text-gold">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Magnetic wrapper (desktop) ---------- */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, []);
  return <div ref={ref} className="magnetic inline-block">{children}</div>;
}

/* ---------- Custom cursor (desktop only) ---------- */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (reduceMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const el = ref.current;
    if (!el) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const tick = () => {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    const onOver = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(t?.dataset.cursor ?? "");
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);
  if (!enabled) return null;
  return (
    <div ref={ref} aria-hidden="true"
      className={cn("cursor-ring", label && "cursor-ring-active")}>
      {label && <span className="text-[0.55rem] font-bold uppercase tracking-[0.2em] text-gold">{label}</span>}
    </div>
  );
}

/* ---------- Horizontal work strip (desktop) / vertical (mobile) ---------- */
export function WorkStrip() {
  const photos = featuredPhotos;
  const total = String(photos.length).padStart(2, "0");
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = wrap.current, tr = track.current;
    if (!el || !tr || reduceMotion()) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.innerWidth < 768) { tr.style.transform = ""; return; }
      const r = el.getBoundingClientRect();
      const scrollable = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / scrollable));
      const max = tr.scrollWidth - window.innerWidth;
      tr.style.transform = `translate3d(${-p * max}px, 0, 0)`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={wrap} className="work-strip">
      <div className="work-strip-sticky">
        <div ref={track} className="work-strip-track">
          {photos.map((p, i) => (
            <Link key={p.src} to="/work" search={{ c: p.category }} data-cursor="view"
              className="group relative block w-full shrink-0 overflow-hidden border border-border bg-charcoal md:w-[62vw] lg:w-[48vw]">
              <img src={p.src} alt={p.alt} loading="lazy" width={p.width} height={p.height}
                {...protectImage} className="block h-[58vh] w-full object-contain object-top md:h-[70vh]" />
              <Watermark />
              <div className="border-t border-gold/25 bg-background p-6 md:p-8">
                <p className="eyebrow">{p.category}</p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="font-head text-xl uppercase tracking-wide md:text-2xl">{p.belowLabel ?? p.caption}</p>
                  <span className="font-head text-sm text-gold">{String(i + 1).padStart(2, "0")} / {total}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Photo-led service exploration ---------- */
const serviceTiles = [
  { title: "Photography", line: "Portraits, real estate, corporate, cinema stills.", anchor: "photography", photo: "democracy-got-soul" },
  { title: "Video", line: "Music videos, commercials, corporate, real estate.", anchor: "video", photo: "man-of-destiny" },
  { title: "Editing", line: "Your footage, graded and finished.", anchor: "editing", photo: "fourva-tech-bw" },
  { title: "Marketing", line: "Content that gets your name seen.", anchor: "marketing", photo: "next-level-motivation" },
  { title: "Events & Worship", line: "Coverage that tells the whole story.", anchor: "event-photo", photo: "fourva-tech-color" },
  { title: "Retainers", line: "Ongoing content, every month.", anchor: "retainers", photo: "the-golden-hour" },
];
export function ServiceTiles() {
  return <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
    {serviceTiles.map((tile) => {
      const photo = portfolioPhotos.find((p) => p.src.includes(tile.photo));
      if (!photo) return null;
      return <Link key={tile.title} to="/services" hash={tile.anchor} className="group block min-w-0" data-cursor="view">
        <div className="overflow-hidden bg-charcoal">
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" {...protectImage}
            className="block h-auto w-full origin-top transition-transform duration-1000 group-hover:scale-[1.02] motion-reduce:transform-none" />
        </div>
        <div className="mt-5 border-t border-gold/40 pt-5">
          <div className="flex items-center justify-between gap-3"><h3 className="font-head text-3xl uppercase">{tile.title}</h3><ArrowUpRight className="h-5 w-5 shrink-0 text-gold" /></div>
          <p className="mt-3 text-sm text-muted-foreground">{tile.line}</p>
          <p className="mt-4 text-xs uppercase tracking-widest text-gold">Explore</p>
        </div>
      </Link>;
    })}
  </div>;
}

/* ---------- Sticky mobile Book button ---------- */
export function StickyBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const primaryVisible = Array.from(document.querySelectorAll("main [data-primary]" )).some((button) => {
        const r = button.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight;
      });
      setShow(window.scrollY > window.innerHeight * 0.7 && !primaryVisible);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={cn("fixed inset-x-4 bottom-4 z-40 transition-all duration-300 md:hidden",
      show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-16 opacity-0")}>
      <Link to="/book"
        className="flex min-h-12 items-center justify-center bg-gold text-[0.72rem] font-bold uppercase tracking-[0.28em] text-gold-foreground">
        Book a Shoot
      </Link>
    </div>
  );
}

/* ---------- Hidden-until-supplied slots ---------- */
export function Testimonials({ quotes }: { quotes: { text: string; name: string }[] }) {
  if (!quotes.length) return null;
  return (
    <section className="border-t border-border py-24">
      <div className="container-ag">
        <p className="eyebrow">Kind Words</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {quotes.map((q) => (
            <blockquote key={q.name} className="border-l-2 border-gold pl-6">
              <p className="font-accent text-xl italic">{q.text}</p>
              <footer className="mt-3 text-sm text-muted-foreground">{q.name}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BeforeAfter({ pairs }: { pairs: { before: string; after: string; alt: string }[] }) {
  const [pos, setPos] = useState(50);
  if (!pairs.length) return null;
  const p = pairs[0];
  return (
    <section className="border-t border-border py-24">
      <div className="container-ag">
        <p className="eyebrow">Raw vs. Graded</p>
        <div className="relative mt-10 overflow-hidden border border-border"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
          }}>
          <img src={p.after} alt={p.alt} className="block w-full" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img src={p.before} alt="" aria-hidden="true" className="block h-full w-full object-cover" style={{ maxWidth: "none" }} />
          </div>
          <div className="absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }} />
        </div>
      </div>
    </section>
  );
}
