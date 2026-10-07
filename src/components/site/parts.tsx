import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Instagram, Facebook, Youtube, Linkedin, Music2, Twitter, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socials, projectTypes } from "@/lib/site";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/film", label: "Film" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

const icons: Record<string, typeof Instagram> = {
  Instagram, Facebook, YouTube: Youtube, TikTok: Music2, LinkedIn: Linkedin, X: Twitter,
};

export function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {socials.map((s) => {
        const I = icons[s.name];
        return (
          <a key={s.name} href={s.href} aria-label={s.name} className="text-muted-foreground transition-colors hover:text-gold">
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
      <div className="container-ag flex h-16 items-center justify-between md:h-20">
        <Link to="/" aria-label="Astrogomi Media Group — home" onClick={() => setOpen(false)}>
          <span className="block text-sm font-semibold leading-snug md:text-base">Astrogomi<br /><span className="text-xs font-normal text-muted-foreground">Media Group</span></span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "!text-gold" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block"><SocialIcons /></div>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="container-ag flex flex-col py-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === "/" }}
                className="py-3 font-display text-2xl tracking-widest" activeProps={{ className: "text-gold" }}>
                {n.label}
              </Link>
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
          <p className="text-xl font-semibold">Astrogomi Media Group</p>
          <p className="mt-5 eyebrow">We create. We tell your story.</p>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          {nav.map((n) => <Link key={n.to} to={n.to} className="hover:text-gold">{n.label}</Link>)}
        </nav>
        <div className="md:text-right">
          <p className="eyebrow">Let's create something</p>
          <SocialIcons className="mt-4 md:justify-end" />
        </div>
      </div>
      <div className="container-ag border-t border-border py-6 text-xs text-muted-foreground">
        © {new Date().getFullYear()} Astrogomi Media Group. All rights reserved.
      </div>
    </footer>
  );
}

/** Clearly labeled slot for real photos/videos still to come. */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden border border-dashed border-gold/30 bg-charcoal letterbox", className)}>
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        <ImageIcon className="h-6 w-6 text-gold/60" />
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">Placeholder</span>
        <span className="font-display text-sm tracking-widest text-foreground/80">{label}</span>
      </div>
    </div>
  );
}

export function GoldButton({ to, children, variant = "solid" }: { to: string; children: ReactNode; variant?: "solid" | "ghost" }) {
  return (
    <Link to={to}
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

export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <section className="letterbox border-b border-border pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="container-ag fade-up">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl md:text-7xl">{title}</h1>
        {sub && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{sub}</p>}
      </div>
    </section>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const field = "w-full border-b border-input bg-transparent py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold";
  if (sent)
    return (
      <div className="border border-gold/40 p-10 text-center">
        <p className="font-display text-2xl text-gold">Thank you.</p>
        <p className="mt-3 text-sm text-muted-foreground">
          This form isn't connected to an inbox yet (placeholder). Your details were not sent.
        </p>
      </div>
    );
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-6 md:grid-cols-2">
      <input required name="name" placeholder="Name" className={field} />
      <input required type="email" name="email" placeholder="Email" className={field} />
      <input type="tel" name="phone" placeholder="Phone" className={field} />
      <select required name="type" defaultValue="" className={cn(field, "bg-background")}>
        <option value="" disabled>Project Type</option>
        {projectTypes.map((t) => <option key={t}>{t}</option>)}
      </select>
      <input type="date" name="date" aria-label="Desired Date" className={field} />
      <input name="location" placeholder="Location" className={field} />
      <select name="budget" defaultValue="" className={cn(field, "bg-background md:col-span-2")}>
        <option value="" disabled>Budget Range</option>
        <option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $5,000</option><option>$5,000+</option><option>Not sure yet</option>
      </select>
      <textarea required name="message" rows={4} placeholder="Tell us about your project" className={cn(field, "md:col-span-2 resize-none")} />
      <div className="md:col-span-2">
        <button type="submit" className="min-h-12 bg-gold px-9 text-[0.72rem] font-bold uppercase tracking-[0.28em] text-gold-foreground hover:brightness-110">
          Start My Project
        </button>
      </div>
    </form>
  );
}
