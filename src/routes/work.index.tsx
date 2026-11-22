import { createFileRoute } from "@tanstack/react-router";
import { projects } from "@/content/work";
import { BigCta, PageHero, ProjectCard } from "@/components/site/sections";
export const Route = createFileRoute("/work/")({
  head: () => ({ meta: [{ title: "Our Work — ICW Technologies" }, { name: "description", content: "Selected social, brand, web, performance and content projects." }, { property: "og:title", content: "Our Work — ICW Technologies" }, { property: "og:description", content: "Selected social, brand, web, performance and content projects." }] }),
  component: () => (<><PageHero eyebrow="Our work" title={<>Big ideas. <span className="text-gradient">Beautiful execution.</span></>} sub="These are sample layouts — real case studies are coming soon." />
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2">{projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</section><BigCta /></>),
});
