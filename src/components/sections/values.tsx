import { ArrowUpRight } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Button } from "@/components/ui/button";
import { valuesContent } from "@/content/site";

export function Values() {
  return (
    <section
      id="why-me"
      className="relative overflow-hidden bg-forest-deep py-24 text-cream sm:py-28 lg:py-32"
    >
      <div
        className="surface-grid pointer-events-none absolute inset-0 opacity-[0.22]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-0 size-[420px] rounded-full bg-clay/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow tone="light">{valuesContent.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-cream sm:text-5xl">
              {valuesContent.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-cream/65 lg:ml-auto">
              {valuesContent.description}
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {valuesContent.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <li
                key={item.title}
                className="group border-t border-white/12 py-7 first:border-t-0 sm:[&:nth-child(2)]:border-t-0 lg:[&:nth-child(3)]:border-t-0"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-heading text-sm tracking-[0.1em] text-clay-soft"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-cream transition-colors duration-300 group-hover:border-clay-soft/60 group-hover:bg-clay/20">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-2xl font-medium text-cream">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/65">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-col gap-5 border-t border-white/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-cream/65">
            Have a role that values reliability, clean work, and genuine care for animals?
            I would be glad to talk.
          </p>
          <Button
            asChild
            className="h-12 w-fit shrink-0 rounded-full bg-cream px-6 text-sm font-semibold text-forest hover:bg-white"
          >
            <a href="#contact">
              Start a Conversation
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
