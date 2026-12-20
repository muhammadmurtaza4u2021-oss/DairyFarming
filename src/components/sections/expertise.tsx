import { SectionEyebrow } from "@/components/section-eyebrow";
import { expertiseContent } from "@/content/site";

export function Expertise() {
  return (
    <section
      id="expertise"
      className="relative bg-sand/60 py-24 sm:py-28 lg:py-32"
    >
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow>{expertiseContent.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl">
              {expertiseContent.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:ml-auto">
              {expertiseContent.description}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-3">
          {expertiseContent.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <li
                key={item.title}
                className="group relative flex h-full flex-col rounded-2xl border border-border/80 bg-cream-light p-6 shadow-[0_20px_50px_-42px_rgba(18,37,26,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-clay/35 hover:shadow-[0_26px_55px_-30px_rgba(18,37,26,0.3)] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-forest text-cream transition-colors duration-300 group-hover:bg-clay">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span
                    className="font-heading text-2xl leading-none text-forest/15 transition-colors duration-300 group-hover:text-clay/35"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-[1.35rem] font-semibold leading-snug tracking-[-0.01em] text-forest">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
