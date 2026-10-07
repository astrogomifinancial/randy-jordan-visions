import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-mobile-background.jpg.asset.json";
import { PageHero, GoldButton } from "@/components/site/parts";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/about")({
  head: () => meta("About", "Astrogomi Media Group exists to capture people, places, ideas, businesses, moments and stories through powerful visual media."),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title={<>We create.<br /><span className="text-gold">We tell your story.</span></>} />
      <section className="py-20">
        <div className="container-ag grid gap-12 lg:grid-cols-2 lg:items-center">
          <img src={hero.url} alt="Randy L. Jordan, founder of Astrogomi Media Group" loading="lazy" className="w-full" />
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>Astrogomi Media Group exists to capture people, places, ideas, businesses, moments, and stories through powerful visual media.</p>
            <p>We're not just someone with a camera. We're a creative partner — from the first idea to the final frame.</p>
            <p className="font-script text-4xl text-gold">Randy L. Jordan</p>
            <p className="eyebrow">Creative · Storyteller · Visionary</p>
            <div className="pt-4"><GoldButton to="/contact">Start Your Project</GoldButton></div>
          </div>
        </div>
      </section>
    </>
  );
}
