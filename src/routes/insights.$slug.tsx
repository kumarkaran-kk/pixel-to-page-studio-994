import { createFileRoute, notFound } from "@tanstack/react-router";
import { getPost } from "@/content/insights";
import { BigCta, PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => { const p = getPost(params.slug); if (!p) throw notFound(); return p; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.title} — ICW Insights` }, { name: "description", content: loaderData.excerpt }, { property: "og:title", content: loaderData.title }, { property: "og:description", content: loaderData.excerpt }, { property: "og:type", content: "article" }] : [{ title: "Article not found" }, { name: "robots", content: "noindex" }] }),
  component: () => { const p = Route.useLoaderData(); return (<>
    <PageHero eyebrow={`${p.category} · ${p.readTime}`} title={p.title} sub={p.excerpt} />
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-16 sm:px-8">{p.sections.map((s) => <section key={s.heading}><h2 className="text-3xl font-bold text-ink">{s.heading}</h2><p className="mt-3 text-lg leading-relaxed text-muted-foreground">{s.body}</p></section>)}</article><BigCta /></>); },
});
