import { createFileRoute } from "@tanstack/react-router";
import { BigCta, PageHero, Process, WhyUs } from "@/components/site/sections";
export const Route = createFileRoute("/why-icw")({
  head: () => ({ meta: [{ title: "Why ICW Technologies" }, { name: "description", content: "Not another agency — a creative growth partner that grows with you." }, { property: "og:title", content: "Why ICW Technologies" }, { property: "og:description", content: "Not another agency — a creative growth partner that grows with you." }] }),
  component: () => (<><PageHero eyebrow="Why ICW" title={<>Creative partners, <span className="text-gradient">not order-takers.</span></>} /><WhyUs /><Process /><BigCta /></>),
});
