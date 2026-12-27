import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import crest from "@/assets/logo-crest.png.asset.json";
import crestAvif from "@/assets/optimized/logo-crest.avif";
import { PageHero } from "@/components/site/parts";
import { meta } from "@/lib/meta";
import { cn } from "@/lib/utils";
import { budgetRanges, getService, priceLabel, serviceCatalog, serviceGroups, sessionPackages, vibes, type Wardrobes } from "@/lib/booking-pricing";
import { Button } from "@/components/ui/button";
import { submitBooking } from "@/lib/booking.functions";

export const Route = createFileRoute("/book")({
  validateSearch: (s: Record<string, unknown>): { service?: string } =>
    typeof s.service === "string" && getService(s.service) ? { service: s.service } : {},
  head: () => meta("Book a Photo or Video Shoot in Middle Georgia | Astrogomi Media Group", "Book a family, portrait, event, real estate or video shoot in Middle Georgia. See starting prices, pick a date and hear back within 24 hours.", "/book"),
  component: Book,
});

type Form = {
  service?: string; preferredDate: string; preferredTime: string; backupDate: string;
  locationMode?: "address" | "help"; location: string; vibe: string; wardrobes?: Wardrobes;
  fullName: string; email: string; phone: string; peopleCount: string; notes: string; website: string;
  propertyAddress: string; scope: string; projectDescription: string; budget: string; timeline: string;
};
const empty: Form = { preferredDate: "", preferredTime: "", backupDate: "", location: "", vibe: "", fullName: "", email: "", phone: "", peopleCount: "1", notes: "", website: "", propertyAddress: "", scope: "", projectDescription: "", budget: "", timeline: "" };

const field = "mt-2 w-full border border-border bg-background px-4 py-3 text-foreground focus:border-gold focus:outline-none";
const label = "text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground";

function Book() {
  const search = Route.useSearch();
  const [f, setF] = useState<Form>({ ...empty, service: search.service });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState("");
  const send = useServerFn(submitBooking);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));

  const svc = getService(f.service);
  const kind = svc?.kind;
  const steps = ["Service", "When", "Where", ...(kind === "session" ? ["Wardrobes"] : []), ...(kind === "realEstate" || kind === "project" ? ["Project"] : []), "Details"];
  const current = steps[step];

  function validate(name: string) {
    const e: Record<string, string> = {};
    if (name === "Service" && !f.service) e.service = "Choose what you need.";
    if (name === "When") {
      if (!f.preferredDate) e.preferredDate = "Pick a preferred date.";
      if (!f.preferredTime) e.preferredTime = "Pick a preferred time.";
    }
    if (name === "Where") {
      if (!f.locationMode) e.locationMode = "Choose an option.";
      if (f.locationMode === "address" && !f.location.trim()) e.location = "Tell me where.";
      if (f.locationMode === "help" && !f.vibe) e.vibe = "Pick a vibe.";
    }
    if (name === "Project" && kind === "project" && f.projectDescription.trim().length < 5) e.projectDescription = "Give me a short description.";
    if (name === "Wardrobes" && !f.wardrobes) e.wardrobes = "Choose a wardrobe option.";
    if (name === "Details") {
      if (f.fullName.trim().length < 2) e.fullName = "Please add your full name.";
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please add a valid email.";
      if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Please add a phone number.";
      if (!(Number(f.peopleCount) >= 1)) e.peopleCount = "At least 1 person.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function next() {
    if (!validate(current)) return;
    if (step < steps.length - 1) return setStep(step + 1);
    if (!f.service || !f.locationMode) return;
    setBusy(true); setServerError("");
    try {
      await send({ data: {
        service: f.service, preferredDate: f.preferredDate, preferredTime: f.preferredTime, backupDate: f.backupDate,
        locationMode: f.locationMode, location: f.location, vibe: f.vibe, wardrobes: kind === "session" ? f.wardrobes : undefined,
        propertyAddress: f.propertyAddress, scope: f.scope, projectDescription: f.projectDescription, budget: f.budget, timeline: f.timeline,
        fullName: f.fullName, email: f.email, phone: f.phone, peopleCount: Number(f.peopleCount), notes: f.notes, website: f.website,
      } });
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  if (done) return <ThankYou />;

  const Err = ({ k }: { k: string }) => errors[k] ? <p className="mt-2 text-sm text-destructive">{errors[k]}</p> : null;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHero eyebrow="Book a Shoot" title="Let's Create Something Unforgettable." sub="Tell me what you need and I'll get back to you within 24 hours." />
      <section className="py-16 md:py-24">
        <div className="container-ag grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <ol className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Steps">
              {steps.map((s, i) => (
                <li key={s} className={cn(label, i === step && "text-gold", i < step && "text-foreground")}>
                  {String(i + 1).padStart(2, "0")} {s}
                </li>
              ))}
            </ol>

            <div className="mt-10 min-h-[18rem]">
              {current === "Service" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">What do you need?</legend>
                  {serviceGroups.map((g) => (
                    <div key={g} className="mt-8">
                      <p className="eyebrow">{g}</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {serviceCatalog.filter((s) => s.group === g).map((s) => (
                          <Card key={s.id} active={f.service === s.id} onClick={() => { set("service", s.id); if (s.kind !== "session") set("wardrobes", undefined); }}>
                            <span className="font-display text-lg leading-snug">{s.title}</span>
                            <span className="mt-1 block text-sm font-semibold text-gold">{priceLabel(s.price)}</span>
                            <span className="mt-2 block text-sm text-muted-foreground">{s.blurb}</span>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                  <Err k="service" />
                </fieldset>
              )}

              {current === "When" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">When?</legend>
                  <div className="mt-6 grid gap-6 sm:grid-cols-3">
                    <label className="block"><span className={label}>Preferred date *</span>
                      <input type="date" min={today} className={field} value={f.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} /><Err k="preferredDate" /></label>
                    <label className="block"><span className={label}>Preferred time *</span>
                      <input type="time" className={field} value={f.preferredTime} onChange={(e) => set("preferredTime", e.target.value)} /><Err k="preferredTime" /></label>
                    <label className="block"><span className={label}>Backup date</span>
                      <input type="date" min={today} className={field} value={f.backupDate} onChange={(e) => set("backupDate", e.target.value)} /></label>
                  </div>
                </fieldset>
              )}

              {current === "Where" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">Where?</legend>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Card active={f.locationMode === "address"} onClick={() => set("locationMode", "address")}><span className="font-display text-xl">I have a location in mind</span></Card>
                    <Card active={f.locationMode === "help"} onClick={() => set("locationMode", "help")}><span className="font-display text-xl">Help me choose</span></Card>
                  </div>
                  <Err k="locationMode" />
                  {f.locationMode === "address" && (
                    <label className="mt-6 block"><span className={label}>Address or location *</span>
                      <input className={field} maxLength={300} value={f.location} onChange={(e) => set("location", e.target.value)} /><Err k="location" /></label>
                  )}
                  {f.locationMode === "help" && (
                    <div className="mt-6"><span className={label}>Pick a vibe *</span>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {vibes.map((v) => (
                          <Button variant="ghost" key={v} type="button" onClick={() => set("vibe", v)}
                            className={cn("min-h-11 border px-4 text-sm", f.vibe === v ? "border-gold text-gold" : "border-border text-foreground/80 hover:border-gold/60")}>{v}</Button>
                        ))}
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">I'll recommend a spot and confirm it with you.</p>
                      <Err k="vibe" />
                    </div>
                  )}
                  <p className="mt-8 border-l-2 border-gold pl-4 text-sm text-muted-foreground">All locations are confirmed by Randy before booking is final. Travel fees may apply beyond 30 miles.</p>
                </fieldset>
              )}

              {current === "Wardrobes" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">Wardrobes</legend>
                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {([1, 2, 3] as Wardrobes[]).map((w) => {
                      const p = sessionPackages[w];
                      return (
                        <Card key={w} active={f.wardrobes === w} onClick={() => set("wardrobes", w)}>
                          <span className={label}>{w} wardrobe{w > 1 ? "s" : ""}</span>
                          <span className="mt-2 block text-lg font-semibold text-gold">${p.price}</span>
                          <span className="mt-2 block text-sm text-muted-foreground">{p.duration} · {p.photos} edited photos</span>
                        </Card>
                      );
                    })}
                  </div>
                  <Err k="wardrobes" />
                </fieldset>
              )}

              {current === "Project" && kind === "realEstate" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">The property</legend>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <label className="block sm:col-span-2"><span className={label}>Property address (optional)</span>
                      <input className={field} maxLength={300} value={f.propertyAddress} onChange={(e) => set("propertyAddress", e.target.value)} /></label>
                    <label className="block sm:col-span-2"><span className={label}>{svc?.group === "Video" ? "Video length" : "Number of photos"}</span>
                      <input className={field} maxLength={200} placeholder={svc?.group === "Video" ? "e.g. 60–90 seconds" : "e.g. 25 photos"} value={f.scope} onChange={(e) => set("scope", e.target.value)} /></label>
                  </div>
                </fieldset>
              )}

              {current === "Project" && kind === "project" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">The project</legend>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <label className="block sm:col-span-2"><span className={label}>Short description *</span>
                      <textarea rows={4} maxLength={2000} className={field} value={f.projectDescription} onChange={(e) => set("projectDescription", e.target.value)} /><Err k="projectDescription" /></label>
                    <label className="block"><span className={label}>Budget range</span>
                      <select className={field} value={f.budget} onChange={(e) => set("budget", e.target.value)}>
                        <option value="">Choose one</option>
                        {budgetRanges.map((b) => <option key={b}>{b}</option>)}
                      </select></label>
                    <label className="block"><span className={label}>Timeline</span>
                      <input className={field} maxLength={200} placeholder="e.g. Launching in March" value={f.timeline} onChange={(e) => set("timeline", e.target.value)} /></label>
                  </div>
                </fieldset>
              )}

              {current === "Details" && (
                <fieldset>
                  <legend className="text-2xl md:text-3xl">Details</legend>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <label className="block"><span className={label}>Full name *</span><input className={field} maxLength={100} autoComplete="name" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} /><Err k="fullName" /></label>
                    <label className="block"><span className={label}>Email *</span><input type="email" className={field} maxLength={255} autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /><Err k="email" /></label>
                    <label className="block"><span className={label}>Phone *</span><input type="tel" className={field} maxLength={30} autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /><Err k="phone" /></label>
                    <label className="block"><span className={label}>Number of people *</span><input type="number" min={1} className={field} value={f.peopleCount} onChange={(e) => set("peopleCount", e.target.value)} /><Err k="peopleCount" /></label>
                    <label className="block sm:col-span-2"><span className={label}>Tell me about your vision</span><textarea rows={5} maxLength={3000} className={field} value={f.notes} onChange={(e) => set("notes", e.target.value)} /></label>
                    <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={f.website} onChange={(e) => set("website", e.target.value)} name="website" />
                  </div>
                </fieldset>
              )}
            </div>

            {serverError && <p className="mt-6 text-sm text-destructive">{serverError}</p>}
            <div className="mt-10 flex flex-wrap gap-4">
              {step > 0 && <Button variant="ghost" type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="min-h-12 border border-foreground/40 px-7 text-[0.72rem] font-bold uppercase tracking-[0.28em] hover:border-gold hover:text-gold">Back</Button>}
              <Button variant="ghost" type="button" disabled={busy} onClick={next} className="min-h-12 bg-gold px-7 text-[0.72rem] font-bold uppercase tracking-[0.28em] text-gold-foreground hover:brightness-110 disabled:opacity-60">
                {step === steps.length - 1 ? (busy ? "Sending…" : "Send Request") : "Continue"}
              </Button>
            </div>
          </div>

          <aside className="min-w-0 lg:col-span-4">
            <div className="border-t border-gold/25 py-6 lg:sticky lg:top-32">
              {svc && <p className="text-sm font-normal text-gold">{svc.kind === "session" && f.wardrobes ? `Starting at $${sessionPackages[f.wardrobes].price}` : svc.price.type === "custom" ? "Custom quote confirmed by Randy." : priceLabel(svc.price).replace(/^From /, "Starting at ").replace(/^\$/, "Starting at $")}</p>}
              <p className="mt-3 text-xs text-muted-foreground">Final quote confirmed by Randy.</p>
              <p className="mt-4 text-xs text-muted-foreground">No payment is collected on this form.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Card({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <Button variant="ghost" type="button" aria-pressed={active} onClick={onClick}
      className={cn("block h-auto min-h-28 min-w-0 w-full whitespace-normal border p-6 text-left transition-colors", active ? "border-gold bg-gold/5" : "border-border hover:border-gold/60")}>
      {children}
    </Button>
  );
}

function ThankYou() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-ag max-w-2xl text-center">
        <picture className="contents"><source className="hidden" type="image/avif" srcSet={crestAvif} /><img src={crest.url} alt="Astrogomi Media Group" className="mx-auto h-auto w-40" /></picture>
        <h1 className="mt-8 text-4xl md:text-5xl">Request received.</h1>
        <p className="mt-4 text-muted-foreground">Thank you. I'll respond within 24 hours. This is a request, not a confirmed booking.</p>
        <p className="eyebrow mt-12">What happens next</p>
        <ol className="mx-auto mt-6 max-w-md space-y-4 text-left">
          {["I review your request.", "I contact you to confirm details and location.", "We lock in your date."].map((s, i) => (
            <li key={s} className="flex gap-4 border-b border-border pb-4"><span className="font-display text-gold">0{i + 1}</span><span>{s}</span></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
