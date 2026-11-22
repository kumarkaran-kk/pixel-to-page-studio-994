import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — ICW Technologies" }, { name: "description", content: "Terms of Service for the ICW Technologies website." }, { property: "og:title", content: "Terms of Service — ICW Technologies" }, { property: "og:description", content: "Terms of Service for the ICW Technologies website." }] }),
  component: () => (<><PageHero eyebrow="Legal" title="Terms of Service" /><section className="mx-auto max-w-3xl px-5 py-16 text-lg text-muted-foreground sm:px-8"><p>This Terms of Service is a placeholder and will be replaced with the final, legally reviewed version. Enquiries submitted through our contact form are stored securely and used only to respond to you.</p></section></>),
});
