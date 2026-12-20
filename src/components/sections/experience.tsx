import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  MapPin,
} from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Button } from "@/components/ui/button";
import { experienceContent, siteConfig } from "@/content/site";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-background py-24 sm:py-28 lg:py-32"
    >
      <div className="container-page">
        <div className="max-w-3xl">
          <SectionEyebrow>{experienceContent.eyebrow}</SectionEyebrow>
          <h2 className="mt-5 text-balance font-heading text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl">
            {experienceContent.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {experienceContent.description}
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <article className="flex h-full flex-col rounded-[2rem] border border-border/80 bg-cream-light p-7 shadow-[0_30px_60px_-45px_rgba(18,37,26,0.45)] sm:p-9 lg:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-cream">
                    <BriefcaseBusiness className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
                      Primary Role
                    </p>
                    <h3 className="mt-2 font-heading text-3xl font-medium leading-tight text-forest sm:text-[2rem]">
                      {experienceContent.role}
                    </h3>
                  </div>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-sand px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                  <CalendarDays className="size-4 text-clay" aria-hidden="true" />
                  {experienceContent.duration}
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                {experienceContent.summary}
              </p>

              <div className="mt-7 border-t border-border pt-7">
                <h4 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
                  Core Responsibilities
                </h4>
                <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {experienceContent.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-forest/80"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-8">
                <p className="flex items-start gap-2.5 rounded-xl bg-sand/60 px-4 py-3 text-sm leading-relaxed text-forest/75">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                  {experienceContent.detailsNote}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    asChild
                    className="h-12 rounded-full bg-forest px-6 text-sm font-semibold text-cream hover:bg-forest-deep"
                  >
                    <a href="#contact">
                      Discuss a Role
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          </div>

          <div className="lg:col-span-5">
            <aside className="flex h-full flex-col rounded-[2rem] bg-forest p-7 text-cream sm:p-9 lg:p-10">
              <SectionEyebrow tone="light">{experienceContent.principlesTitle}</SectionEyebrow>
              <h3 className="mt-4 font-heading text-3xl font-medium leading-tight text-cream">
                The habits behind the work.
              </h3>

              <ul className="mt-8 flex flex-1 flex-col">
                {experienceContent.principles.map((principle) => {
                  const Icon = principle.icon;

                  return (
                    <li
                      key={principle.title}
                      className="flex gap-4 border-b border-white/10 py-5 first:pt-0 last:border-b-0"
                    >
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-clay-soft">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-heading text-xl font-medium text-cream">
                          {principle.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-cream/65">
                          {principle.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-8 flex items-center gap-2.5 border-t border-white/10 pt-6 text-xs font-medium text-cream/55">
                <span className="size-1.5 shrink-0 rounded-full bg-clay-soft" aria-hidden="true" />
                {siteConfig.availability}
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
