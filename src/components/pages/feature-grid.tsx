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
      className="relative scroll-mt-28 overflow-hidden bg-mist py-8 md:scroll-mt-40 lg:py-12"
    >
      <div className="container-x relative">
        <Reveal>
          <SectionHeading title={title} description={description} />
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-5">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="group flex h-auto items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:border-accent-200 hover:shadow-card-hover sm:gap-5 sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition duration-300 ease-out group-hover:bg-accent-600 group-hover:text-white">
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
