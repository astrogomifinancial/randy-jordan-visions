import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero-mobile-background.jpg.asset.json";
import { Photo } from "@/components/site/photo";
import { PageHero, GoldButton } from "@/components/site/parts";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/about")({
  head: () => meta("About Randy L. Jordan | Astrogomi Media Group (AMG)", "We have stories to tell. Astrogomi Media Group uses photography, videography, cinematography and film to capture moments and preserve the feeling."),
  component: About,
});

const stories = [
  "In a family laughing together.",
  "In a couple beginning a new chapter.",
  "In a wedding.",
  "In a child growing up.",
  "In an entrepreneur building something from nothing.",
  "In an artist creating music.",
  "In a filmmaker bringing an idea to life.",
  "In a business building its identity.",
  "In a person simply trying to preserve a moment they never want to forget.",
];

const time = ["Time keeps moving.", "People change.", "Children grow.", "Businesses evolve.", "Places disappear.", "Moments happen once."];

function About() {
  return (
    <>
      <PageHero logo eyebrow="About AMG Group" title={<>We Have <span className="text-gold">Stories to Tell.</span></>} sub="Randy L. Jordan is a photographer and videographer based in Middle Georgia, serving McRae, Covington, and beyond." />
      <section className="py-20">
        <div className="container-ag grid gap-12 lg:grid-cols-2 lg:items-start">
          <Photo src={hero.url} alt="Randy L. Jordan, founder of Astrogomi Media Group" loading="lazy" className="w-full lg:sticky lg:top-28" />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="text-foreground">I got into photography, videography, and cinematography because I believe people need their stories told.</p>
            <p>I have a story of my own—a story shaped by my life, my experiences, my passions, and the things that have made me who I am. Somewhere along that journey, I discovered that I had a natural connection with the camera. I became fascinated with what I could capture, what I could create, and how a single image or moving frame could communicate something words sometimes cannot.</p>
            <p>The more I learned, the better I became.</p>
            <p>And eventually, I realized something:</p>
            <p className="font-display text-2xl text-gold">My story wasn't the only story worth telling.</p>
            <p className="text-foreground">There are stories everywhere.</p>
            <ul className="space-y-2 border-l border-gold/40 pl-5">
              {stories.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p>That's where Astrogomi Media Group comes in.</p>
            <p>We use photography, videography, cinematography, film, and visual storytelling to capture those moments and give them a place to live.</p>
            <p className="text-foreground">Because time keeps moving.</p>
            <ul className="space-y-1">{time.slice(1).map((s) => <li key={s}>{s}</li>)}</ul>
            <p>We want to stamp some of those precious moments into the fabric of time and space itself—through photographs, through video, through recordings, through music, and through the art of visual storytelling.</p>
            <p className="text-foreground">That's what we do.</p>
            <p>We don't simply want to show you what happened. <span className="text-foreground">We want you to feel it.</span></p>
            <p>We want to capture the passion, the personality, the emotion, the atmosphere, and the story—and put it on screen in a way that allows you to experience it again.</p>
            <p>Whether we're photographing a family, covering an event, capturing a worship service, creating cinematic content, shooting a music video, or helping bring a film to life, the mission remains the same:</p>
            <div className="space-y-1 py-2 font-display text-2xl text-foreground">
              <p>Tell the story.</p><p>Capture the moment.</p><p className="text-gold">Preserve the feeling.</p>
            </div>
            <p>This is Astrogomi Media Group (AMG).</p>
            <p className="font-display text-3xl text-foreground">We Create.<br /><span className="text-gold">We Tell Your Story.</span></p>
            <p className="font-script text-4xl text-gold">Randy L. Jordan</p>
            <p>Now booking weddings, family sessions, and real estate.</p>
            <div className="pt-4"><GoldButton to="/contact">Start Your Project</GoldButton></div>
          </div>
        </div>
      </section>
    </>
  );
}
