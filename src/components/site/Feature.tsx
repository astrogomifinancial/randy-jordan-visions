import type { ReactNode } from "react";
import { Placeholder, GoldButton } from "./parts";
import { cn } from "@/lib/utils";

export function Feature({
  id, eyebrow, title, children, items, cta, ctaTo = "/work", flip, shots,
}: {
  id?: string; eyebrow: string; title: ReactNode; children?: ReactNode; items?: string[];
  cta?: string; ctaTo?: string; flip?: boolean; shots: string[];
}) {
  return (
    <section id={id} className="border-t border-border py-24 md:py-32">
      <div className={cn("container-ag grid items-center gap-12 lg:grid-cols-12", flip && "lg:[&>*:first-child]:order-2")}>
        <div className="grid grid-cols-2 gap-3 lg:col-span-7">
          <Placeholder label={shots[0]} className="col-span-2 aspect-[16/9]" />
          {shots.slice(1).map((s) => <Placeholder key={s} label={s} className="aspect-[4/5]" />)}
        </div>
        <div className="lg:col-span-5">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 text-3xl md:text-5xl">{title}</h2>
          {children && <div className="mt-6 text-muted-foreground leading-relaxed">{children}</div>}
          {items && (
            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
              {items.map((i) => <li key={i} className="before:mr-2 before:text-gold before:content-['—']">{i}</li>)}
            </ul>
          )}
          {cta && <div className="mt-10"><GoldButton to={ctaTo} variant="ghost">{cta}</GoldButton></div>}
        </div>
      </div>
    </section>
  );
}
