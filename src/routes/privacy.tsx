import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — ICW Technologies" }, { name: "description", content: "Privacy Policy for the ICW Technologies website." }, { property: "og:title", content: "Privacy Policy — ICW Technologies" }, { property: "og:description", content: "Privacy Policy for the ICW Technologies website." }] }),
  component: () => (<><PageHero eyebrow="Legal" title="Privacy Policy" /><section className="mx-auto max-w-3xl px-5 py-16 text-lg text-muted-foreground sm:px-8"><p>This Privacy Policy is a placeholder and will be replaced with the final, legally reviewed version. Enquiries submitted through our contact form are stored securely and used only to respond to you.</p></section></>),
});
