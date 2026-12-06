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
  eyebrow,
  title,
  description,
  items,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  items: ReadonlyArray<FeatureGridItem>;
}) {
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-[#f6f9ff] py-20 lg:py-24"
    >
      <div
        className="absolute inset-0 bg-dots-soft opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div className="container-x relative">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 55} className="h-full">
              <article className="card-surface card-interactive group relative h-full overflow-hidden p-6 lg:p-7">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100/70 text-brand-600 ring-1 ring-brand-100 transition duration-300 ease-out group-hover:from-brand-600 group-hover:to-brand-500 group-hover:text-white group-hover:ring-brand-500">
                  <Icon name={item.icon} className="h-5.5 w-5.5" />
                </span>
                <h3 className="mt-5 font-display text-[18px] leading-snug font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
