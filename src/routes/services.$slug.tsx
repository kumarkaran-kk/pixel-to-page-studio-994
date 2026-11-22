import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { getService } from "@/content/services";
import { BigCta, PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => { const s = getService(params.slug); if (!s) throw notFound(); return s; },
  head: ({ loaderData }) => ({ meta: loaderData ? [{ title: `${loaderData.name} — ICW Technologies` }, { name: "description", content: loaderData.short }, { property: "og:title", content: loaderData.name }, { property: "og:description", content: loaderData.short }] : [{ title: "Service not found" }, { name: "robots", content: "noindex" }] }),
  component: () => { const s = Route.useLoaderData(); return (<>
    <PageHero eyebrow={s.category} title={s.name} sub={s.intro} />
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2">
      {[["What's included", s.includes], ["What you can expect", s.outcomes]].map(([t, l]) => (
        <div key={t as string} className="rounded-[2rem] bg-sky-ice p-8"><h2 className="text-2xl font-bold text-ink">{t as string}</h2>
          <ul className="mt-5 space-y-3">{(l as string[]).map((x) => <li key={x} className="flex gap-3"><Check className="h-5 w-5 text-sky-bright" />{x}</li>)}</ul></div>))}
    </section><BigCta /></>); },
});
