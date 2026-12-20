import { SectionEyebrow } from "@/components/section-eyebrow";
import { siteConfig } from "@/content/site";

export function FarmVideo() {
  if (!siteConfig.video.src) {
    return null;
  }

  return (
    <section id="video" className="relative bg-background py-24 sm:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <SectionEyebrow className="justify-center">Farm Video</SectionEyebrow>
          <h2 className="mt-5 text-balance font-heading text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl">
            A short look at daily farm life.
          </h2>
        </div>
        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] border border-border bg-forest-deep shadow-[0_35px_70px_-45px_rgba(18,37,26,0.7)]">
          <video
            controls
            playsInline
            preload="none"
            poster={siteConfig.video.poster || undefined}
            className="aspect-video h-full w-full object-cover"
          >
            <source src={siteConfig.video.src} />
            Your browser does not support embedded video.
          </video>
        </div>
        {siteConfig.video.caption ? (
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            {siteConfig.video.caption}
          </p>
        ) : null}
      </div>
    </section>
  );
}
