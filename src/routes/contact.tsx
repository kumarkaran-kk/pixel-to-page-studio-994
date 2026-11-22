import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { services } from "@/content/services";
import { budgets, enquirySchema } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { PageHero } from "@/components/site/sections";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact ICW Technologies — Let's Talk" }, { name: "description", content: "Tell us about your project and we'll get back to you." }, { property: "og:title", content: "Contact ICW Technologies — Let's Talk" }, { property: "og:description", content: "Tell us about your project and we'll get back to you." }] }),
  component: Contact,
});
const field = "mt-1.5 w-full rounded-2xl border border-input bg-background px-4 py-3 outline-none focus:border-sky-bright focus:ring-2 focus:ring-sky-accent";
function Contact() {
  const [startedAt] = useState(() => Date.now());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = { ...Object.fromEntries(new FormData(e.currentTarget)), startedAt };
    const parsed = enquirySchema.safeParse(raw);
    if (!parsed.success) { const er: Record<string, string> = {}; parsed.error.issues.forEach((i) => { er[String(i.path[0])] ??= i.message; }); setErrors(er); return; }
    setErrors({}); setState("sending");
    try { const r = await submitEnquiry({ data: parsed.data }); if (r.ok) setState("done"); else { setMsg(r.error); setState("error"); } }
    catch { setMsg("Something went wrong. Please check your details and try again."); setState("error"); }
  }
  const L = ({ n, l, children }: { n: string; l: string; children: React.ReactNode }) => (<label className="block text-sm font-medium text-ink">{l}{children}{errors[n] && <span className="mt-1 block text-xs text-destructive">{errors[n]}</span>}</label>);
  return (<><PageHero eyebrow="Contact" title={<>Let's Make Something <span className="text-gradient">Incredible Together.</span></>} sub="Contact email, phone and location will be added once confirmed." />
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      {state === "done" ? (<div className="rounded-[2rem] bg-sky-ice p-10 text-center"><CheckCircle2 className="mx-auto h-12 w-12 text-sky-bright" /><h2 className="mt-4 text-3xl font-bold text-ink">Thanks — we've got it.</h2><p className="mt-2 text-muted-foreground">Your enquiry has been saved. We'll be in touch soon.</p></div>) : (
      <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-[2rem] border border-sky-accent/40 bg-background p-6 shadow-soft sm:grid-cols-2 sm:p-10">
        <L n="full_name" l="Full Name *"><input name="full_name" className={field} autoComplete="name" /></L>
        <L n="email" l="Business Email *"><input name="email" type="email" className={field} autoComplete="email" /></L>
        <L n="phone" l="Phone Number"><input name="phone" className={field} autoComplete="tel" /></L>
        <L n="company" l="Company / Brand"><input name="company" className={field} /></L>
        <L n="service" l="Service Interested In *"><select name="service" className={field} defaultValue=""><option value="" disabled>Choose…</option>{services.map((s) => <option key={s.slug}>{s.name}</option>)}<option>Not sure yet</option></select></L>
        <L n="budget" l="Project Budget (optional)"><select name="budget" className={field} defaultValue=""><option value="">Prefer not to say</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select></L>
        <div className="sm:col-span-2"><L n="message" l="Tell Us About Your Project *"><textarea name="message" rows={5} className={field} /></L></div>
        <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        {state === "error" && <p className="text-sm text-destructive sm:col-span-2">{msg}</p>}
        <button disabled={state === "sending"} className="btn-primary sm:col-span-2">{state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Send enquiry</button>
      </form>)}
    </section></>);
}
