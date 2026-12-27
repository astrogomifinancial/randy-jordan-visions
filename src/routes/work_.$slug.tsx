import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHero, Placeholder, GoldButton } from "@/components/site/parts";
import { projects } from "@/lib/site";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/work_/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return meta("Project not found", "This Astrogomi Media Group project is not available.");
    const d = loaderData.project.description ?? "A project by Astrogomi Media Group.";
    return meta(loaderData.project.title, d, `/work/${loaderData.project.slug}`);
  },
  notFoundComponent: () => <PageHero eyebrow="Work" title="Project not found" />,
  component: ProjectPage,
});

function ProjectPage() {
  const { project: p } = Route.useLoaderData();
  const facts = [["Client", p.client], ["Category", p.categories.join(", ")], ["Location", p.location], ["Date", p.date]];
  const blocks = [["The Story", p.story], ["The Creative Direction", p.direction], ["The Production", p.production]];
  return (
    <>
      <PageHero eyebrow="Project" title={p.title} sub={p.description} />
      <section className="py-16">
        <div className="container-ag">
          {p.cover ? <img src={p.cover} alt={p.title} className="w-full" /> : <Placeholder label="Cover" className="aspect-video" />}
          <dl className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            {facts.map(([k, v]) => <div key={k}><dt className="eyebrow">{k}</dt><dd className="mt-2">{v || "—"}</dd></div>)}
          </dl>
          {blocks.map(([k, v]) => v && (
            <div key={k} className="mt-16 max-w-3xl"><h2 className="text-3xl">{k}</h2><p className="mt-4 text-muted-foreground">{v}</p></div>
          ))}
          {p.videoUrl && <iframe src={p.videoUrl} title={p.title} loading="lazy" className="mt-16 aspect-video w-full" allowFullScreen />}
          <h2 className="mt-16 text-3xl">The Final Visuals</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {(p.gallery ?? []).map((g) => <img key={g} src={g} alt={p.title} loading="lazy" className="w-full" />)}
          </div>
          <div className="mt-16"><GoldButton to="/contact">Start Your Project</GoldButton></div>
        </div>
      </section>
    </>
  );
}
