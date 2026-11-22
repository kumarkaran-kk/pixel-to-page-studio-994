import { createFileRoute } from "@tanstack/react-router";
import { AboutSplit, BigCta, PageHero, Process } from "@/components/site/sections";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About ICW Technologies" }, { name: "description", content: "Where creative ideas meet intelligent strategy — meet ICW Technologies." }, { property: "og:title", content: "About ICW Technologies" }, { property: "og:description", content: "Where creative ideas meet intelligent strategy — meet ICW Technologies." }] }),
  component: () => (<><PageHero eyebrow="About" title={<>Your Vision. Our Creativity. <span className="text-gradient">Unlimited Possibilities.</span></>} sub="A creative digital growth partner offering comprehensive digital marketing under one roof." /><AboutSplit /><Process /><BigCta /></>),
});
