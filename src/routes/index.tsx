import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { HeroVisual } from "@/components/site/HeroVisual";
import { Reveal } from "@/components/site/motion";
import { AboutSplit, BigCta, BrandStatement, FeaturedServices, InsightsPreview, Process, Showcase, Testimonials, WhyUs, WorkPreview } from "@/components/site/sections";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "ICW Technologies — We Create Impact" }, { name: "description", content: "A creative digital marketing agency: branding, social, SEO, ads, websites and content under one roof." }, { property: "og:title", content: "ICW Technologies — We Create Impact" }, { property: "og:description", content: "A creative digital marketing agency: branding, social, SEO, ads, websites and content under one roof." }] }),
  component: Home,
});
function Home() {
  return (<>
    <section className="relative overflow-hidden bg-hero pt-32 pb-16 lg:min-h-screen lg:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <div>
          <Reveal><h1 className="text-5xl font-bold uppercase leading-[0.95] text-ink sm:text-6xl xl:text-7xl">We don't just<br />do marketing.<br /><span className="text-gradient animate-shimmer">We create impact.</span></h1></Reveal>
          <Reveal delay={0.1}><p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">From building unforgettable brands to driving measurable digital growth, ICW Technologies brings strategy, creativity and technology together to make your business stand out.</p></Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary group">Let's Grow Your Brand <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            <Link to="/services" className="btn-ghost">Explore Our Services</Link>
          </Reveal>
        </div>
        <Reveal delay={0.2}><HeroVisual /></Reveal>
      </div>
      <a href="#statement" className="mx-auto mt-6 hidden w-fit items-center gap-2 text-sm text-muted-foreground lg:flex">Scroll <ChevronDown className="h-4 w-4 animate-bounce" /></a>
    </section>
    <div id="statement"><BrandStatement /></div>
    <FeaturedServices /><AboutSplit /><WorkPreview /><WhyUs /><Process /><Showcase /><Testimonials /><InsightsPreview /><BigCta />
  </>);
}
