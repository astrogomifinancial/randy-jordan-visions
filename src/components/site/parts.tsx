import script from "@/assets/logo-script.png.asset.json";
import headerLogo from "@/assets/amg-header-logo.png.asset.json";
import crest from "@/assets/logo-crest.png.asset.json";
import scriptAvif from "@/assets/optimized/logo-script.avif";
import headerLogoAvif from "@/assets/optimized/amg-header-logo.avif";
import crestAvif from "@/assets/optimized/logo-crest.avif";
import { Photo } from "@/components/site/photo";
import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ChevronDown, Menu, X, Instagram, Facebook, Youtube, Linkedin, Music2, Twitter, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socials, projectTypes, serviceSections, creditLine } from "@/lib/site";
import { useServerFn } from "@tanstack/react-start";
import { inquirySchema } from "@/lib/inquiry-schema";
import { submitInquiry } from "@/lib/inquiry.functions";
import { cn } from "@/lib/utils";
import { Watermark, protectImage } from "@/components/site/watermark";

const nav = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/book", label: "Book a Shoot" },
] as const;

const icons: Record<string, typeof Instagram> = {
  Instagram, Facebook, YouTube: Youtube, TikTok: Music2, LinkedIn: Linkedin, X: Twitter,
};

export function SocialIcons({ className }: { className?: string }) {
  const realSocials = socials.filter((s) => /^https:\/\//.test(s.href) && icons[s.name]);
  if (!realSocials.length) return null;
  return (
    <div className={cn("flex items-center gap-1", className)}>
      {realSocials.map((s) => {
        const I = icons[s.name];
        return (
          <a key={s.name} href={s.href} aria-label={s.name} className="inline-flex h-11 w-11 items-center justify-center text-muted-foreground transition-colors hover:text-gold">
            <I className="h-4 w-4" />
          </a>
        );
      })}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-ag flex h-20 items-center justify-between gap-4 md:h-24">
        <Link to="/" className="min-w-0 shrink-0" aria-label="AMG — home" onClick={() => setOpen(false)}>
          <picture className="contents"><source className="hidden" type="image/avif" srcSet={headerLogoAvif} /><img src={headerLogo.url} alt="Astrogomi Media Group" width={1304} height={554} className="h-10 w-auto md:h-[52px]" /></picture>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
          {nav.map((n) => n.to === "/services" ? (
            <div key={n.to} className="group relative">
              <Link to="/services" aria-haspopup="true"
                className="inline-flex items-center gap-1 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "!text-gold" }}>
                {n.label}<ChevronDown className="h-3 w-3" />
              </Link>
              <div className="invisible absolute left-1/2 top-full min-w-48 -translate-x-1/2 border border-border bg-background/95 py-2 opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {serviceSections.map((s) => (
                  <Link key={s.id} to={s.id === "retainers" ? "/retainers" : "/services"} hash={s.id === "retainers" ? undefined : s.id}
                    className="block px-5 py-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground hover:text-gold">
                    {s.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "!text-gold" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block"><SocialIcons /></div>
        <div className="flex shrink-0 items-center gap-1 lg:hidden">
        <Link to="/book" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center border border-gold px-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-gold">Book</Link>
        <Button variant="ghost" size="icon" className="h-11 w-11" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container-ag flex flex-col py-4">
            {nav.map((n) => (
              <div key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
                  className="block py-3 font-display text-2xl tracking-widest" activeProps={{ className: "text-gold" }}>
                  {n.label}
                </Link>
                {n.to === "/services" && (
                  <div className="mb-2 grid grid-cols-2 gap-x-4 border-l border-gold/40 pl-4">
                    {serviceSections.map((s) => (
                      <Link key={s.id} to={s.id === "retainers" ? "/retainers" : "/services"} hash={s.id === "retainers" ? undefined : s.id} onClick={() => setOpen(false)}
                        className="py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground hover:text-gold">
                        {s.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <SocialIcons className="pt-4" />
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal">
      <div className="container-ag grid gap-10 py-16 md:grid-cols-3">
        <div>
          <Link to="/" aria-label="Astrogomi Media Group — home"><picture className="contents"><source className="hidden" type="image/avif" srcSet={scriptAvif} /><img src={script.url} alt="Astrogomi Media Group" loading="lazy" className="h-16 w-auto" /></picture></Link>
          <p className="mt-5 text-sm text-muted-foreground"><a href="mailto:AstrogomiMedia@gmail.com" className="hover:text-gold">AstrogomiMedia@gmail.com</a><br /><a href="tel:+14785784072" className="hover:text-gold">478-578-4072</a></p>
          <p className="mt-5 eyebrow">We create. We tell your story.</p>
          <p className="mt-3 text-xs text-muted-foreground">{creditLine}</p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          {nav.map((n) => <Link key={n.to} to={n.to} className="hover:text-gold">{n.label}</Link>)}
        </nav>
        <div className="md:text-right">
          <p className="eyebrow">Let's create something worth remembering.</p>
          <SocialIcons className="mt-4 md:justify-end" />
        </div>
      </div>
      <div className="container-ag border-t border-border py-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} AMG Group. All rights reserved.
      </div>
    </footer>
  );
}

/** Clearly labeled slot for real photos/videos still to come. */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden border border-dashed border-gold/30 bg-charcoal", className)}>
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        <ImageIcon className="h-6 w-6 text-gold/60" />
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">Placeholder</span>
        <span className="font-display text-sm tracking-widest text-foreground/80">{label}</span>
      </div>
    </div>
  );
}

export function GoldButton({ to, children, variant = "solid", search }: { to: string; children: ReactNode; variant?: "solid" | "ghost"; search?: Record<string, string> }) {
  return (
    <Link data-primary={variant === "solid" ? "true" : undefined} to={to} search={search as never}
      className={cn(
        "inline-flex min-h-12 items-center justify-center px-7 text-[0.72rem] font-bold uppercase tracking-[0.28em] transition-all",
        variant === "solid"
          ? "bg-gold text-gold-foreground hover:brightness-110"
          : "border border-foreground/40 text-foreground hover:border-gold hover:text-gold",
      )}>
      {children}
    </Link>
  );
}

export function Crest({ className }: { className?: string }) {
  return <picture className="contents"><source className="hidden" type="image/avif" srcSet={crestAvif} /><img src={crest.url} alt="Astrogomi Media Group crest" loading="lazy" className={cn("h-auto w-40", className)} /></picture>;
}

export function PageHero({ eyebrow, title, sub, logo }: { eyebrow: string; title: ReactNode; sub?: string; logo?: boolean }) {
  return (
    <section className="border-b border-border pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="container-ag fade-up">
        {logo && <Crest className="mb-8 w-40 md:w-52" />}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl md:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{sub}</p>}
      </div>
    </section>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [emailSent, setEmailSent] = useState(true);
  const send = useServerFn(submitInquiry);
  const field = "w-full border-b border-input bg-transparent py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold";
  if (sent) return <div className="border-t border-gold/40 py-10"><p className="font-display text-2xl text-gold">Request received.</p><p className="mt-3 text-sm text-muted-foreground">{emailSent ? "Thank you. Check your inbox. I'll respond within 24 hours." : "Your request is saved. Please call 478-578-4072 if you don't hear from us."}</p></div>;
  return <form className="grid gap-6 md:grid-cols-2" onSubmit={async (e) => {
    e.preventDefault(); const values = new FormData(e.currentTarget); setBusy(true); setError("");
    try {
      const data = inquirySchema.parse({ kind: "contact", fullName: values.get("name"), email: values.get("email"), phone: values.get("phone"), projectType: values.get("type"), date: values.get("date"), location: values.get("location"), budget: values.get("budget"), planning: values.get("message"), website: values.get("website") });
      const result = await send({ data }); setEmailSent(result.emailSent); setSent(true);
    } catch { setError("We couldn't send that request. Please try again or call 478-578-4072."); } finally { setBusy(false); }
  }}>
    <input required name="name" aria-label="Name" placeholder="Name" minLength={2} maxLength={100} autoComplete="name" className={field} />
    <input required type="email" name="email" aria-label="Email" placeholder="Email" maxLength={255} autoComplete="email" className={field} />
    <input type="tel" name="phone" aria-label="Phone" placeholder="Phone" maxLength={30} className={field} />
    <select required name="type" aria-label="Project Type" defaultValue="" className={cn(field, "bg-background")}>
      <option value="" disabled>Project Type</option>{projectTypes.map((t) => <option key={t}>{t}</option>)}
    </select>
    <input type="date" name="date" aria-label="Desired Date" className={field} />
    <input name="location" aria-label="Location" placeholder="Location" maxLength={300} className={field} />
    <label className="md:col-span-2 text-sm text-muted-foreground">Budget (optional)<input name="budget" maxLength={40} defaultValue="Not sure yet" className={field} /></label>
    <textarea required name="message" aria-label="Tell us about your project" rows={4} maxLength={3000} placeholder="Tell us about your project" className={cn(field, "md:col-span-2 resize-none")} />
    <input name="website" className="hidden" tabIndex={-1} aria-hidden="true" autoComplete="off" defaultValue="" />
    {error && <p role="alert" className="md:col-span-2 text-sm text-destructive">{error}</p>}
    <div className="md:col-span-2"><Button data-primary="true" type="submit" disabled={busy} className="min-h-12 bg-gold px-9 text-[0.72rem] font-bold uppercase tracking-[0.28em] text-gold-foreground hover:bg-gold/90">{busy ? "Sending…" : "Start My Project"}</Button></div>
  </form>;
}

export function CategoryCard({ name, no, description, cover, coverAlt, preserveAspectRatio = false, embeddedTitle = false, watermark, setting = "Middle Georgia" }: { setting?: string; watermark?: "bottom-right" | "top-right" | "top-left"; name: string; no: string; description: string; cover?: string; coverAlt?: string; preserveAspectRatio?: boolean; embeddedTitle?: boolean }) {
  if (cover && embeddedTitle) {
    return (
      <Link to="/work" search={{ c: name }} className="group block self-start overflow-hidden border border-border bg-charcoal">
        <div className="relative">
          <Photo src={cover} alt={coverAlt ?? `${name} — Astrogomi Media Group`} loading="lazy" {...protectImage} className="block h-auto w-full transition-[filter] duration-700 group-hover:brightness-110 motion-reduce:transition-none" />
          <Watermark />
        </div>
        <div className="p-6 md:p-8">
          <h3 className="eyebrow">{name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{setting}</p>
        </div>
      </Link>
    );
  }
  return (
    <Link to="/work" search={{ c: name }} className="group relative block aspect-[4/5] overflow-hidden border border-border bg-charcoal sm:aspect-[16/11]">
      {cover ? (
        <Photo src={cover} alt={coverAlt ?? `${name} — Astrogomi Media Group`} loading="lazy" {...protectImage} className={cn("absolute inset-0 h-full w-full", preserveAspectRatio ? "object-contain transition-[filter] duration-700 group-hover:brightness-110 motion-reduce:transition-none" : "object-cover transition-transform duration-700 group-hover:scale-105")} />
      ) : (
        <div className="letterbox absolute inset-0 flex items-center justify-center">
          <span className="border border-gold/40 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-gold">Coming soon</span>
        </div>
      )}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/80 to-transparent p-6 md:p-8">
        <span className="font-display text-sm text-gold">{no}</span>
        <h3 className="mt-1 text-3xl transition-colors group-hover:text-gold md:text-4xl">{name}</h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">{description}</p>
      </div>
      {cover && <Watermark />}
    </Link>
  );
}

export function NowBooking() {
  return (
    <div className="flex flex-col gap-5 border border-gold/40 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
      <div className="min-w-0">
        <p className="eyebrow">Now Booking</p>
        <p className="mt-2 text-foreground/90">Weddings · Family sessions · Real estate</p>
      </div>
      <GoldButton to="/book">Book Now</GoldButton>
    </div>
  );
}
