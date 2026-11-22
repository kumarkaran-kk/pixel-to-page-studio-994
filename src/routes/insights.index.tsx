import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/content/insights";
import { PageHero, PostCard } from "@/components/site/sections";
export const Route = createFileRoute("/insights/")({
  head: () => ({ meta: [{ title: "Insights — ICW Technologies" }, { name: "description", content: "Fresh ideas on social media, SEO, branding, advertising, content and marketing technology." }, { property: "og:title", content: "Insights — ICW Technologies" }, { property: "og:description", content: "Fresh ideas on social media, SEO, branding, advertising, content and marketing technology." }] }),
  component: () => (<><PageHero eyebrow="Insights" title={<>Fresh ideas. <span className="text-gradient">Smarter marketing.</span></>} />
    <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-3">{posts.map((p, i) => <PostCard key={p.slug} p={p} i={i} />)}</section></>),
});
