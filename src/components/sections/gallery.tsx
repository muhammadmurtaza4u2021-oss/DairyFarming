import Image from "next/image";
import { Info } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { galleryContent, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

const spanClasses = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="relative bg-sand/60 py-24 sm:py-28 lg:py-32"
    >
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionEyebrow>{galleryContent.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl">
              {galleryContent.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:ml-auto">
              {galleryContent.description}
            </p>
          </div>
        </div>

        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-clay/20 bg-cream-light/80 px-4 py-3.5 text-sm leading-relaxed text-forest/80 sm:items-center sm:px-5">
          <Info className="mt-0.5 size-4 shrink-0 text-clay sm:mt-0" aria-hidden="true" />
          <p>
            {galleryContent.notice}{" "}
            <a
              href={siteConfig.creditsPath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-forest underline decoration-clay/50 underline-offset-4 transition-colors hover:text-clay"
            >
              View photo credits
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-x-5 gap-y-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-x-6">
          {galleryContent.items.map((item, index) => (
            <figure key={item.src} className={cn("group", spanClasses[index])}>
              <div className="relative h-[280px] overflow-hidden rounded-[1.5rem] bg-sand shadow-[0_25px_55px_-40px_rgba(18,37,26,0.5)] sm:h-[360px] lg:h-[430px]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw"
                  style={{ objectPosition: item.position }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-forest-deep/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/90 backdrop-blur-md">
                  Illustrative
                </span>
                <span
                  className="absolute right-4 top-4 font-heading text-sm text-cream/80"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")} / 06
                </span>
              </div>
              <figcaption className="mt-5 px-1">
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
                  <span className="h-px w-5 bg-clay/60" aria-hidden="true" />
                  {item.category}
                </p>
                <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-forest/80">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
