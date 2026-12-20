import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroHighlights, siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-cream"
    >
      <Image
        src="/media/hero-sunset-cows.jpg"
        alt="Illustrative stock photo of dairy cows in a green pasture at sunset"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_55%]"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,24,16,0.94)_0%,rgba(10,24,16,0.82)_34%,rgba(10,24,16,0.42)_66%,rgba(10,24,16,0.2)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/5 to-forest-deep/55"
        aria-hidden="true"
      />

      <div className="container-page relative flex flex-1 flex-col justify-end pb-10 pt-36 sm:pb-12 sm:pt-40 lg:pb-14 lg:pt-44">
        <div className="max-w-3xl">
          <div className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/90 backdrop-blur-md sm:text-[11px]">
            <span
              className="size-1.5 rounded-full bg-clay-soft ring-4 ring-clay-soft/20"
              aria-hidden="true"
            />
            {siteConfig.role} · 5 Years’ Experience
          </div>

          <h1 className="animate-rise animate-rise-delay-1 mt-6 font-heading text-[2.85rem] font-medium leading-[1.02] tracking-[-0.02em] text-cream sm:text-6xl lg:text-7xl xl:text-[5.3rem]">
            A steady hand for
            <span className="block italic text-clay-soft">healthier herds.</span>
          </h1>

          <p className="animate-rise animate-rise-delay-2 mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            I’m Muhammad Zulfiqar, a Dairy Farm Assistant with five years of hands-on
            experience in cattle care, milking, feeding, calf management, and the daily
            routines that keep a dairy farm running well.
          </p>

          <div className="animate-rise animate-rise-delay-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              asChild
              className="h-12 rounded-full bg-cream px-6 text-sm font-semibold text-forest shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)] hover:bg-white"
            >
              <a href="#contact">
                Discuss an Opportunity
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-white/30 bg-white/5 px-6 text-sm font-semibold text-cream backdrop-blur-sm hover:border-white/50 hover:bg-white/12 hover:text-cream"
            >
              <a href="#experience">
                View Experience
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6 sm:mt-16 lg:mt-20">
          <dl className="grid gap-6 sm:grid-cols-3 sm:gap-8">
            {heroHighlights.map((item) => (
              <div
                key={item.value}
                className="flex flex-col gap-1.5 sm:border-l sm:border-white/15 sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="font-heading text-2xl font-medium text-cream sm:text-[1.7rem]">
                  {item.value}
                </dt>
                <dd className="max-w-[16rem] text-sm leading-relaxed text-cream/65">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-col gap-2 text-[11px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-clay-soft" aria-hidden="true" />
              {siteConfig.availability}
            </p>
            <p>Illustrative stock photo: Brianna Sanders / Unsplash</p>
          </div>
        </div>
      </div>
    </section>
  );
}
