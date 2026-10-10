import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ContactForm } from "@/components/site/parts";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/contact")({
  head: () => meta("Start Your Project", "Have a moment to capture, a story to tell, a brand to build or a film to make? Let's talk."),
  component: () => (
    <>
      <PageHero logo eyebrow="Contact" title="Let's create something worth remembering."
        sub="Have a moment to capture? A story to tell? A brand to build? A film to make? Let's talk." />
      <section className="py-20"><div className="container-ag max-w-4xl"><ContactForm /></div></section>
    </>
  ),
});
