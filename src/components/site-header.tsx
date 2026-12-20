"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid
          ? "border-b border-border/80 bg-background/92 py-3 shadow-[0_10px_40px_-30px_rgba(15,30,22,0.6)] backdrop-blur-xl"
          : "border-b border-transparent py-5",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} — back to top`}
        >
          <BrandMark className="size-10 shrink-0" />
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-heading text-lg font-semibold tracking-tight transition-colors sm:text-xl",
                solid ? "text-forest" : "text-cream",
              )}
            >
              {siteConfig.name}
            </span>
            <span
              className={cn(
                "mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors",
                solid ? "text-muted-foreground" : "text-cream/70",
              )}
            >
              {siteConfig.role}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative text-sm font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-clay after:transition-all after:duration-300 hover:after:w-full",
                solid ? "text-forest/75 hover:text-forest" : "text-cream/80 hover:text-cream",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            asChild
            className={cn(
              "h-10 rounded-full px-5 text-sm font-semibold transition-colors",
              solid
                ? "bg-forest text-cream hover:bg-forest-deep"
                : "bg-cream text-forest hover:bg-white",
            )}
          >
            <a href="#contact">
              Start a Conversation
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open navigation menu"
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden",
                solid
                  ? "border-border bg-cream-light text-forest hover:bg-sand"
                  : "border-white/25 bg-white/10 text-cream backdrop-blur-md hover:bg-white/20",
              )}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[88%] max-w-sm gap-0 border-border bg-background p-0"
          >
            <SheetHeader className="border-b border-border px-6 py-6 text-left">
              <SheetTitle className="font-heading text-2xl text-forest">
                {siteConfig.name}
              </SheetTitle>
              <SheetDescription className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {siteConfig.role}
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile" className="flex flex-1 flex-col px-3 py-5">
              {navItems.map((item, index) => (
                <SheetClose asChild key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-lg font-medium text-forest transition-colors hover:bg-sand/60"
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-heading text-sm text-clay" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay"
                      aria-hidden="true"
                    />
                  </a>
                </SheetClose>
              ))}
            </nav>

            <SheetFooter className="border-t border-border px-6 py-6">
              <p className="flex items-start gap-2.5 text-xs font-semibold uppercase leading-relaxed tracking-[0.14em] text-forest/80">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-clay" aria-hidden="true" />
                {siteConfig.availability}
              </p>
              <Button
                asChild
                className="mt-4 h-12 w-full rounded-full bg-forest px-5 text-sm font-semibold text-cream hover:bg-forest-deep"
              >
                <a href="#contact" onClick={() => setOpen(false)}>
                  Discuss an Opportunity
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
