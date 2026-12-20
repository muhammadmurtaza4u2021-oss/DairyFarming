import type { ComponentType, SVGProps } from "react";
import {
  CheckCircle2,
  Info,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { contactContent, siteConfig } from "@/content/site";
import {
  getContactChannels,
  hasDirectContact,
  type ContactChannelId,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

const channelIcons: Record<ContactChannelId, ComponentType<SVGProps<SVGSVGElement>>> = {
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
};

export function Contact() {
  const channels = getContactChannels();
  const hasContact = hasDirectContact();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-background py-24 sm:py-28 lg:py-32"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionEyebrow>{contactContent.eyebrow}</SectionEyebrow>
            <h2 className="mt-5 max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-forest sm:text-5xl">
              {contactContent.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {contactContent.description}
            </p>

            {!hasContact ? (
              <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-dashed border-clay/35 bg-cream-light/70 px-4 py-3 text-sm leading-relaxed text-forest/75">
                <Info className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                {contactContent.emptyStateNote}
              </p>
            ) : null}

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {channels.map((channel) => {
                const Icon = channelIcons[channel.id];

                return (
                  <li
                    key={channel.id}
                    className={cn(
                      "flex items-center gap-3.5 rounded-2xl border p-4 sm:p-5",
                      channel.available
                        ? "border-border bg-cream-light shadow-[0_18px_40px_-32px_rgba(18,37,26,0.45)]"
                        : "border-dashed border-border",
                      channel.id === "email" && "sm:col-span-2",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-xl",
                        channel.available
                          ? "bg-forest text-cream"
                          : "bg-sand text-muted-foreground",
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {channel.label}
                      </span>
                      <span
                        className={cn(
                          "mt-1 block break-words font-medium",
                          channel.available
                            ? "text-forest"
                            : "italic text-muted-foreground/75",
                        )}
                      >
                        {channel.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {channel.helper}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-forest p-7 text-cream shadow-[0_35px_70px_-45px_rgba(18,37,26,0.7)] sm:p-9 lg:p-10">
              <div
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-6 -top-6 size-36 rounded-full border border-clay-soft/20"
                aria-hidden="true"
              />

              <div className="relative flex h-full flex-col">
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/85">
                  <span className="size-1.5 rounded-full bg-clay-soft" aria-hidden="true" />
                  {siteConfig.availabilityShort}
                </p>

                <h3 className="mt-6 max-w-sm font-heading text-3xl font-medium leading-tight text-cream sm:text-[2.1rem]">
                  {contactContent.focusTitle}
                </h3>

                <ul className="mt-6 space-y-3.5">
                  {contactContent.focusItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[15px] leading-snug text-cream/80"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-clay-soft"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <dl className="mt-8 grid gap-4 border-t border-white/12 pt-7">
                  {contactContent.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-baseline justify-between gap-6 border-b border-white/10 pb-3 last:border-b-0 last:pb-0"
                    >
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/50">
                        {fact.label}
                      </dt>
                      <dd className="text-right text-sm font-medium text-cream/90">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-8 border-l-2 border-clay-soft pl-4 font-heading text-xl font-medium italic leading-snug text-cream/90 lg:mt-auto lg:pt-8">
                  “{contactContent.quote}”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
