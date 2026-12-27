import { createFileRoute } from "@tanstack/react-router";
import { PageHero, ContactForm } from "@/components/site/parts";
import { meta } from "@/lib/meta";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact Astrogomi Media Group (AMG) | Middle Georgia", "Have a moment to capture? A story to tell? Let's talk with Astrogomi Media Group about your next production in Middle Georgia.", "/contact"),
  component: () => (
    <>
      <PageHero logo eyebrow="Contact" title="Let's create something worth remembering."
        sub="Have a moment to capture? A story to tell? Let's talk." />
      <section className="py-20"><div className="container-ag max-w-4xl"><ContactForm /></div></section>
    </>
  ),
});
