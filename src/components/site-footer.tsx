import { ArrowUp, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { footerContent, navItems, siteConfig } from "@/content/site";
import { getContactChannels } from "@/lib/contact";

export function SiteFooter() {
  const email = getContactChannels().find(
    (channel) => channel.id === "email" && channel.available,
  );

  return (
    <footer className="bg-forest-deep text-cream/70">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3"
              aria-label={`${siteConfig.name} — back to top`}
            >
              <BrandMark className="size-11" />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-xl font-semibold tracking-tight text-cream">
                  {siteConfig.name}
                </span>
                <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/50">
                  {siteConfig.role}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
              {footerContent.description}
            </p>
            <p className="mt-5 flex items-start gap-2.5 text-xs font-medium leading-relaxed text-cream/75">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-clay-soft" aria-hidden="true" />
              {siteConfig.availability}
            </p>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay-soft">
              Explore
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-cream/65 transition-colors hover:text-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-clay-soft">
              Connect
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {email ? (
                <li>
                  <span className="break-all text-cream/65">{email.value}</span>
                </li>
              ) : (
                <li>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-cream/65 transition-colors hover:text-cream"
                  >
                    Contact details
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={siteConfig.creditsPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cream/65 transition-colors hover:text-cream"
                >
                  Photo credits
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-cream/45">
              {footerContent.disclaimer}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse gap-5 border-t border-white/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-2 font-medium text-cream/65 transition-colors hover:text-cream"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
