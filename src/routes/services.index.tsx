import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { serviceCategories, services } from "@/content/services";
import { BigCta, FeaturedServices, PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [{ title: "Services — ICW Technologies" }, { name: "description", content: "22 digital marketing services: social, SEO, ads, branding, web, content, video and analytics." }, { property: "og:title", content: "Services — ICW Technologies" }, { property: "og:description", content: "22 digital marketing services: social, SEO, ads, branding, web, content, video and analytics." }] }),
  component: () => (<>
    <PageHero eyebrow="Services" title={<>Everything digital. <span className="text-gradient">One team.</span></>} />
    <FeaturedServices />
    <section className="mx-auto max-w-7xl space-y-14 px-5 py-16 sm:px-8">
      {serviceCategories.map((c) => (<div key={c}><h2 className="text-3xl font-bold text-ink">{c}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{services.filter((s) => s.category === c).map((s) => (
          <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="group flex items-start justify-between gap-3 rounded-2xl border border-sky-accent/40 bg-background p-5 hover:bg-sky-ice">
            <span><span className="text-xs font-bold text-sky-bright">{s.num}</span><span className="block font-display font-bold text-ink">{s.name}</span><span className="mt-1 block text-sm text-muted-foreground">{s.short}</span></span>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-sky-deep transition-transform group-hover:rotate-45" /></Link>))}</div></div>))}
    </section><BigCta /></>),
});
