import { createFileRoute, notFound } from "@tanstack/react-router";
import { getProject } from "@/content/work";
import { BigCta, PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => { const p = getProject(params.slug); if (!p) throw notFound(); return p; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.title} — ICW Work` }, { name: "description", content: loaderData.summary }, { property: "og:title", content: loaderData.title }, { property: "og:description", content: loaderData.summary }] : [{ title: "Project not found" }, { name: "robots", content: "noindex" }] }),
  component: () => { const p = Route.useLoaderData(); return (<>
    <PageHero eyebrow={`${p.category} · Sample project`} title={p.title} sub={p.overview} />
    <section className="mx-auto max-w-4xl space-y-10 px-5 py-16 sm:px-8">
      {[["Challenge", p.challenge], ["Creative approach", p.approach]].map(([t, b]) => <div key={t}><h2 className="text-3xl font-bold text-ink">{t}</h2><p className="mt-3 text-lg text-muted-foreground">{b}</p></div>)}
      <div><h2 className="text-3xl font-bold text-ink">Execution</h2><ul className="mt-3 list-disc pl-6 text-lg text-muted-foreground">{p.execution.map((e) => <li key={e}>{e}</li>)}</ul></div>
      <div><h2 className="text-3xl font-bold text-ink">Results</h2><p className="mt-3 text-lg text-muted-foreground">{p.results ?? "Verified results will be added once confirmed with the client."}</p></div>
      <div><h2 className="text-3xl font-bold text-ink">Visual gallery</h2><div className="mt-5 grid grid-cols-2 gap-4">{[0,1,2,3].map((i) => <div key={i} className={`aspect-[4/3] rounded-3xl ${i % 2 ? "bg-cta" : "bg-sky-soft"}`} />)}</div></div>
    </section><BigCta /></>); },
});
