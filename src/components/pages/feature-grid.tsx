import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { IconName } from "@/components/ui/icon";

type FeatureGridItem = {
  title: string;
  description: string;
  icon: IconName;
};

export function FeatureGrid({
  id,
  title,
  description,
  items,
}: {
  id?: string;
  title: ReactNode;
  description: string;
  items: ReadonlyArray<FeatureGridItem>;
}) {
  return (
    <section
      id={id}
      className="relative scroll-mt-28 overflow-hidden bg-mist py-20 md:scroll-mt-40 lg:py-24"
    >
      <div className="container-x relative">
        <Reveal>
          <SectionHeading title={title} description={description} />
        </Reveal>
        <div className="mt-11 grid gap-x-12 md:grid-cols-2 lg:mt-14">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 60}>
              <article className="group flex items-start gap-5 border-t border-navy-200 py-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-navy-700 transition duration-300 group-hover:bg-accent-600 group-hover:text-white">
                  <Icon
                    name={item.icon}
                    className="h-5 w-5"
                    strokeWidth={1.9}
                  />
                </span>
                <div>
                  <h3 className="font-display text-[18px] leading-snug font-bold text-navy-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
