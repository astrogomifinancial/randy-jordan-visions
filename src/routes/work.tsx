import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { PageHero, Placeholder } from "@/components/site/parts";
import { categories, projects } from "@/lib/site";
import { meta } from "@/lib/meta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  validateSearch: z.object({ c: z.string().optional() }),
  head: () => meta("Cinematic Portfolio", "Photography, videography, cinematography and film work by Astrogomi Media Group."),
  component: Work,
});

function Work() {
  const { c } = Route.useSearch();
  const list = c ? projects.filter((p) => p.categories.includes(c as never)) : projects;
  const tabs = ["All", ...categories];
  return (
    <>
      <PageHero eyebrow="Work" title="Cinematic Portfolio" sub="Stories we've told — through the lens, on location." />
      <section className="py-16">
        <div className="container-ag">
          <div className="flex gap-2 overflow-x-auto pb-4">
            {tabs.map((t) => {
              const active = (t === "All" && !c) || t === c;
              return (
                <Link key={t} to="/work" search={t === "All" ? {} : { c: t }}
                  className={cn("shrink-0 border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em]",
                    active ? "border-gold text-gold" : "border-border text-muted-foreground hover:text-foreground")}>
                  {t}
                </Link>
              );
            })}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {list.map((p) => (
              <Link key={p.slug} to="/work/$slug" params={{ slug: p.slug }} className="group block">
                {p.cover ? <img src={p.cover} alt={p.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  : <Placeholder label={p.title} className="aspect-[16/10]" />}
                <h3 className="mt-4 text-2xl group-hover:text-gold">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.categories.join(" · ")}</p>
              </Link>
            ))}
            {list.length === 0 &&
              [1, 2, 3, 4].map((n) => <Placeholder key={n} label={`${c ?? "Project"} — coming soon`} className="aspect-[16/10]" />)}
          </div>
        </div>
      </section>
    </>
  );
}
