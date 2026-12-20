import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Expertise } from "@/components/sections/expertise";
import { FarmVideo } from "@/components/sections/farm-video";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Values } from "@/components/sections/values";
import { expertiseContent, siteConfig } from "@/content/site";
import { getSiteUrl } from "@/lib/site";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  description: siteConfig.seoDescription,
  url: getSiteUrl(),
  knowsAbout: expertiseContent.items.map((item) => item.title),
  hasOccupation: {
    "@type": "Occupation",
    name: siteConfig.role,
    occupationalCategory: "Dairy Farming",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Gallery />
        <FarmVideo />
        <Values />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
