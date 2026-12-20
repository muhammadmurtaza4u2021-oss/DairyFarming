import Image from "next/image";
import { Award, CheckCircle2 } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { aboutContent } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background py-24 sm:py-28 lg:py-36"
    >
      <div className="container-page">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="relative lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -left-4 -top-4 hidden h-full w-full rounded-[2rem] border border-clay/30 sm:block"
                aria-hidden="true"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-[0_35px_70px_-45px_rgba(18,37,26,0.55)]">
                <Image
                  src="/media/about-feeding.jpg"
                  alt="Illustrative stock photo of Jersey cows eating at a feed bunk in a barn"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-forest-deep/55 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/85 backdrop-blur-md">
                  Illustrative image
                </span>
              </div>

              <div className="absolute -bottom-6 -right-3 rounded-2xl border border-border/70 bg-cream-light px-5 py-4 shadow-[0_24px_50px_-30px_rgba(18,37,26,0.5)] sm:-right-7">
                <div className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-forest text-cream">
                    <Award className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-3xl font-semibold leading-none text-forest">
                      5 <span className="text-lg font-medium">Years</span>
                    </p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Hands-on dairy experience
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-10 text-xs leading-relaxed text-muted-foreground sm:pr-6">
              {aboutContent.imageCaption}
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-4">
            <SectionEyebrow>{aboutContent.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-forest sm:text-5xl">
              {aboutContent.title}
            </h2>

            <div className="mt-7 space-y-5 text-base leading-[1.8] text-muted-foreground sm:text-[1.05rem]">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-8 border-l-2 border-clay pl-5 sm:pl-6">
              <p className="font-heading text-xl font-medium italic leading-snug text-forest sm:text-2xl">
                “{aboutContent.quote}”
              </p>
            </blockquote>

            <ul className="mt-8 space-y-3">
              {aboutContent.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-forest/90"
                >
                  <CheckCircle2 className="size-5 shrink-0 text-clay" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-center gap-4 border-t border-border pt-6">
              <span className="font-heading text-2xl italic text-forest">
                Muhammad Zulfiqar
              </span>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">
                Dairy Farm Assistant
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
