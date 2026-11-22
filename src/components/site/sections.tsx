import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Compass, Cpu, Lightbulb, Quote, Rocket, Search, Sparkles, Target, Users, Wand2 } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { featuredServices } from "@/content/services";
import { projects } from "@/content/work";
import { posts } from "@/content/insights";
import { Eyebrow, Reveal } from "./motion";
import { ServiceArt } from "./ServiceArt";

export function SectionHead({ eyebrow, title, sub, center }: { eyebrow: string; title: ReactNode; sub?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-4xl font-bold leading-[1.02] text-ink sm:text-5xl lg:text-6xl">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

export function PageHero({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-hero pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div className="absolute -right-24 top-20 h-72 w-72 rounded-full bg-sphere opacity-30 blur-2xl" aria-hidden />
      <div className="absolute inset-0 dot-grid opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={0.08}><h1 className="mt-6 max-w-5xl text-5xl font-bold leading-[0.98] text-ink sm:text-6xl lg:text-7xl">{title}</h1></Reveal>
        {sub && <Reveal delay={0.16}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{sub}</p></Reveal>}
      </div>
    </section>
  );
}

export function BrandStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 40%"] });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section ref={ref} className="relative mx-auto max-w-6xl px-5 py-28 text-center sm:px-8 sm:py-40">
      <Reveal>
        <p className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink/85 sm:text-5xl lg:text-6xl">
          Your brand deserves more than just visibility.
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="relative mt-6 inline-block font-display text-5xl font-bold uppercase tracking-tight sm:text-7xl lg:text-8xl">
          <span className="text-gradient animate-shimmer">It deserves impact.</span>
          <motion.span style={{ width }} className="absolute -bottom-2 left-0 h-2 rounded-full bg-cta" aria-hidden />
        </p>
      </Reveal>
    </section>
  );
}

export function FeaturedServices() {
  const spans = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
  const tones = ["bg-sky-soft", "bg-background", "bg-sky-ice", "bg-background", "bg-sky-deep", "bg-sky-ice"];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHead eyebrow="Services" title={<>Everything Digital.<br /><span className="text-gradient">One Creative Powerhouse.</span></>} sub="From the first impression to the final conversion, we bring every piece of your digital presence together." />
        <Reveal><Link to="/services" className="btn-ghost group shrink-0">Explore all 22 services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal>
      </div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[260px]">
        {featuredServices.map((s, i) => {
          const dark = tones[i] === "bg-sky-deep";
          return (
            <Reveal key={s.slug} delay={i * 0.06} className={spans[i]}>
              <Link to="/services/$slug" params={{ slug: s.slug }}
                className={`group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[2rem] border border-sky-accent/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-7 ${tones[i]}`}>
                <div className="flex items-start justify-between">
                  <span className={`font-display text-sm font-bold ${dark ? "text-sky-accent" : "text-sky-bright"}`}>{s.num}</span>
                  <span className={`grid h-10 w-10 place-items-center rounded-full transition-all duration-500 group-hover:rotate-45 ${dark ? "bg-background text-sky-deep" : "bg-primary text-primary-foreground"}`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <ServiceArt variant={i} className={`pointer-events-none absolute transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-2 ${i === 0 ? "right-4 top-1/2 w-3/5 -translate-y-1/2 sm:w-1/2" : "right-2 top-10 w-36 opacity-90"}`} />
                <div className="relative max-w-sm">
                  <h3 className={`text-2xl font-bold leading-tight ${i === 0 ? "sm:text-4xl" : ""} ${dark ? "text-primary-foreground" : "text-ink"}`}>{s.name}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-sky-soft" : "text-muted-foreground"}`}>{s.short}</p>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function AboutSplit() {
  const values = [
    { icon: Lightbulb, t: "Creativity With Purpose", d: "Every idea has a job to do for your business." },
    { icon: Target, t: "Strategy Backed by Insight", d: "Decisions grounded in research and real data." },
    { icon: Users, t: "Growth Through Collaboration", d: "We work as an extension of your team." },
  ];
  return (
    <section className="relative overflow-hidden bg-sky-ice py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative aspect-square w-full max-w-lg" aria-hidden>
          <div className="absolute left-0 top-6 h-2/3 w-2/3 rounded-[3rem] bg-cta opacity-90" />
          <div className="glass absolute bottom-0 right-0 h-2/3 w-2/3 rounded-[3rem] p-6 shadow-soft">
            <div className="h-full rounded-[2rem] dot-grid" />
          </div>
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sphere shadow-glow animate-float" />
          <div className="glass absolute right-6 top-0 rounded-2xl px-4 py-3 shadow-soft"><p className="font-display text-sm font-bold text-sky-deep">Strategy</p></div>
          <div className="glass absolute bottom-10 left-2 rounded-2xl px-4 py-3 shadow-soft"><p className="font-display text-sm font-bold text-sky-deep">Creativity</p></div>
          <div className="absolute bottom-1/3 right-1/4 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-background">Technology</div>
        </Reveal>
        <div>
          <SectionHead eyebrow="About ICW" title={<>A Little Creativity.<br />A Lot of Strategy.<br /><span className="text-gradient">Endless Possibilities.</span></>} />
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              At ICW Technologies, we believe great marketing is where creative ideas meet intelligent strategy. We help brands build meaningful connections, strengthen their digital presence and turn opportunities into growth.
            </p>
          </Reveal>
          <ul className="mt-8 space-y-3">
            {values.map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={0.15 + i * 0.07}>
                <li className="flex items-start gap-4 rounded-2xl bg-background p-4 shadow-soft">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky-soft text-sky-deep"><Icon className="h-5 w-5" /></span>
                  <div><p className="font-display font-bold text-ink">{t}</p><p className="text-sm text-muted-foreground">{d}</p></div>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3}><Link to="/about" className="btn-primary group mt-8">Explore Our Story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal>
        </div>
      </div>
    </section>
  );
}

export function ProjectCard({ p, i, large }: { p: (typeof projects)[number]; i: number; large?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);
  const radius = ["rounded-[3rem_1rem_3rem_1rem]", "rounded-[1rem_3rem_1rem_3rem]", "rounded-[2.5rem]"][i % 3];
  return (
    <Link ref={ref} to="/work/$slug" params={{ slug: p.slug }} className="group block">
      <div className={`relative overflow-hidden ${radius} ${large ? "aspect-[16/10]" : "aspect-[4/3]"} bg-${p.palette[0]}`}>
        <motion.div style={{ y }} className="absolute inset-[-10%]">
          <div className={`absolute inset-0 bg-gradient-to-br from-${p.palette[0]} to-${p.palette[1]}`} />
          <div className="absolute left-[12%] top-[18%] h-[55%] w-[45%] rounded-3xl bg-background/80 shadow-soft transition-transform duration-700 group-hover:-rotate-3 group-hover:scale-105" />
          <div className="absolute bottom-[18%] right-[14%] h-[40%] w-[30%] rounded-full bg-sphere shadow-glow transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute right-[30%] top-[22%] h-16 w-16 rounded-full border-8 border-background/70" />
        </motion.div>
        <span className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-sky-deep">Sample project</span>
        <span className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-background text-sky-deep transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-bright">{p.category}</p>
          <h3 className="mt-1.5 text-2xl font-bold leading-tight text-ink">{p.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{p.client}</p>
        </div>
      </div>
    </Link>
  );
}
// keep gradient tokens for dynamic classes
// from-sky-soft to-sky from-sky-accent to-sky-deep from-sky-ice to-sky-bright from-sky to-sky-deep to-sky-bright bg-sky-soft bg-sky-accent bg-sky-ice bg-sky

export function WorkPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead eyebrow="Selected work" title={<>Big Ideas.<br /><span className="text-gradient">Beautiful Execution.</span></>} sub="Sample project layouts — real ICW case studies will be added here soon." />
      <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-12">
        {projects.slice(0, 4).map((p, i) => (
          <Reveal key={p.slug} delay={0.05} className={i % 4 === 0 ? "md:col-span-7" : i % 4 === 1 ? "md:col-span-5 md:mt-24" : i % 4 === 2 ? "md:col-span-5" : "md:col-span-7 md:-mt-16"}>
            <ProjectCard p={p} i={i} large={i % 4 === 0 || i % 4 === 3} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-16 flex justify-center">
        <Link to="/work" className="btn-primary group">View All Projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
      </Reveal>
    </section>
  );
}

export function WhyUs() {
  const items = [
    { icon: Sparkles, t: "Ideas That Stand Out", d: "We push past the obvious to find concepts people remember and talk about.", c: "lg:col-span-5 lg:row-span-2 bg-cta text-primary-foreground" },
    { icon: Compass, t: "Strategies That Make Sense", d: "Clear plans, honest priorities and no jargon — you'll always know why we're doing what we're doing.", c: "lg:col-span-7 bg-background" },
    { icon: Cpu, t: "Creativity Meets Technology", d: "Designers, writers and developers working together, so ideas ship as well as they're imagined.", c: "lg:col-span-4 bg-sky-soft" },
    { icon: Rocket, t: "A Team That Grows With You", d: "From launch to scale, we adapt as your business and goals evolve.", c: "lg:col-span-3 bg-background" },
  ];
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 dot-grid opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead eyebrow="Why ICW" title={<>Not Another Agency.<br /><span className="text-gradient">Your Creative Growth Partner.</span></>} />
        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {items.map(({ icon: Icon, t, d, c }, i) => {
            const onBlue = c.includes("bg-cta");
            return (
              <Reveal key={t} delay={i * 0.07} className={c.split(" ").filter((x) => x.startsWith("lg:")).join(" ")}>
                <div className={`group relative h-full overflow-hidden rounded-[2rem] border border-sky-accent/40 p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft sm:p-8 ${c.split(" ").filter((x) => !x.startsWith("lg:")).join(" ")}`}>
                  <svg viewBox="0 0 200 200" className={`absolute -right-10 -top-10 h-48 w-48 transition-transform duration-1000 group-hover:rotate-90 ${onBlue ? "text-background/30" : "text-sky-accent/50"}`} aria-hidden>
                    <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeDasharray="6 8" />
                    <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" />
                  </svg>
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${onBlue ? "bg-background/20" : "bg-sky-soft text-sky-deep"}`}><Icon className="h-6 w-6" /></span>
                  <h3 className={`mt-8 text-2xl font-bold leading-tight ${onBlue ? "sm:text-4xl" : "text-ink"}`}>{t}</h3>
                  <p className={`mt-3 max-w-md leading-relaxed ${onBlue ? "text-sky-ice" : "text-muted-foreground"}`}>{d}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    { n: "01", t: "Discover", d: "We understand your brand and business goals.", icon: Search },
    { n: "02", t: "Imagine", d: "We turn insights into bold creative concepts.", icon: Wand2 },
    { n: "03", t: "Build", d: "We develop and launch campaigns and experiences.", icon: Cpu },
    { n: "04", t: "Grow", d: "We optimize, measure and continuously improve.", icon: Rocket },
  ];
  const reduce = useReducedMotion();
  return (
    <section className="bg-sky-ice py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead center eyebrow="Our process" title={<>From Hello to <span className="text-gradient">Let's Go Viral.</span></>} />
        <div className="relative mt-16">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="absolute inset-x-0 top-8 hidden h-28 w-full lg:block" aria-hidden>
            <motion.path d="M60 60 C 200 -10, 300 130, 375 60 S 560 -10, 625 60 S 820 130, 940 60" fill="none" stroke="var(--sky)" strokeWidth="2.5" strokeDasharray="8 8"
              initial={{ pathLength: reduce ? 1 : 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: "easeInOut" }} />
          </svg>
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ n, t, d, icon: Icon }, i) => (
              <Reveal key={n} delay={i * 0.12} className={i % 2 ? "lg:mt-16" : ""}>
                <li className="relative rounded-[2rem] bg-background p-7 shadow-soft">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-cta text-primary-foreground shadow-glow"><Icon className="h-7 w-7" /></span>
                  <p className="mt-6 font-display text-sm font-bold text-sky-bright">{n}</p>
                  <h3 className="mt-1 text-3xl font-bold text-ink">{t}</h3>
                  <p className="mt-2 text-muted-foreground">{d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const dashData = {
  Social: { kpis: ["Reach", "Engagement", "Followers"], bars: [40, 55, 48, 70, 62, 85, 78], funnel: [100, 64, 32, 14] },
  SEO: { kpis: ["Impressions", "Clicks", "Keywords"], bars: [30, 38, 45, 52, 60, 68, 80], funnel: [100, 48, 22, 9] },
  Ads: { kpis: ["Spend pacing", "CTR", "Leads"], bars: [60, 52, 70, 66, 75, 72, 88], funnel: [100, 58, 30, 16] },
  Web: { kpis: ["Sessions", "Time on page", "Enquiries"], bars: [50, 45, 58, 62, 55, 74, 70], funnel: [100, 70, 36, 12] },
} as const;
type Tab = keyof typeof dashData;

export function Showcase() {
  const [tab, setTab] = useState<Tab>("Social");
  const d = dashData[tab];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid items-end gap-8 lg:grid-cols-2">
        <SectionHead eyebrow="See it in action" title={<>Every channel.<br /><span className="text-gradient">One clear view.</span></>} sub="An example of the kind of reporting dashboard we build for clients — so you always know what's working." />
        <Reveal className="flex flex-wrap gap-2 lg:justify-end" role="tablist" aria-label="Channels">
          {(Object.keys(dashData) as Tab[]).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${tab === t ? "text-primary-foreground" : "bg-sky-ice text-sky-deep hover:bg-sky-soft"}`}>
              {tab === t && <motion.span layoutId="dash-tab" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </Reveal>
      </div>
      <Reveal className="mt-10">
        <div className="relative rounded-[2.5rem] border border-sky-accent/50 bg-sky-ice p-3 shadow-soft sm:p-5">
          <span className="absolute -top-3 left-8 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-background">Illustrative dashboard · not real ICW data</span>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="grid gap-4 lg:grid-cols-12">
              <div className="grid grid-cols-3 gap-3 lg:col-span-12">
                {d.kpis.map((k, i) => (
                  <div key={k} className="rounded-2xl bg-background p-4 sm:p-5">
                    <p className="text-xs font-medium text-muted-foreground">{k}</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-sky-soft"><motion.div initial={{ width: 0 }} animate={{ width: `${55 + i * 15}%` }} transition={{ duration: 1, delay: 0.1 * i }} className="h-full rounded-full bg-cta" /></div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-background p-5 lg:col-span-7">
                <p className="font-display font-bold text-ink">Audience growth</p>
                <div className="mt-6 flex h-48 items-end gap-2 sm:gap-3">
                  {d.bars.map((h, i) => (
                    <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className={`flex-1 rounded-t-xl ${i === d.bars.length - 1 ? "bg-cta" : "bg-sky-accent/60"}`} />
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-background p-5 lg:col-span-5">
                <p className="font-display font-bold text-ink">Conversion funnel</p>
                <div className="mt-6 space-y-3">
                  {["Visitors", "Engaged", "Leads", "Customers"].map((l, i) => (
                    <div key={l} className="flex items-center gap-3">
                      <span className="w-20 text-xs text-muted-foreground">{l}</span>
                      <div className="h-8 flex-1 rounded-lg bg-sky-ice"><motion.div initial={{ width: 0 }} animate={{ width: `${d.funnel[i]}%` }} transition={{ duration: 0.9, delay: i * 0.1 }} className="h-full rounded-lg bg-gradient-to-r from-sky-bright to-sky-accent" /></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-12">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3 rounded-2xl bg-background p-3">
                    <div className={`h-12 w-12 shrink-0 rounded-xl ${i % 2 ? "bg-sphere" : "bg-cta"}`} />
                    <div className="flex-1 space-y-1.5"><div className="h-2 w-3/4 rounded bg-sky-soft" /><div className="h-2 w-1/2 rounded bg-sky-ice" /></div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

export function Testimonials() {
  const items = [1, 2, 3, 4];
  const [i, setI] = useState(0);
  return (
    <section className="overflow-hidden bg-sky-ice py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHead eyebrow="Testimonials" title={<>Good Work Creates<br /><span className="text-gradient">Great Relationships.</span></>} />
          <div className="flex gap-2">
            <button onClick={() => setI((v) => Math.max(0, v - 1))} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-sky-accent bg-background text-sky-deep hover:bg-sky-soft"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => setI((v) => Math.min(items.length - 1, v + 1))} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground hover:bg-sky-deep"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
        <motion.div className="mt-12 flex gap-5" animate={{ x: `calc(-${i} * (min(85vw, 440px) + 1.25rem))` }} transition={{ type: "spring", stiffness: 120, damping: 22 }}>
          {items.map((n) => (
            <figure key={n} className="w-[85vw] max-w-[440px] shrink-0 rounded-[2rem] border border-sky-accent/50 bg-background p-8 shadow-soft">
              <Quote className="h-8 w-8 text-sky" aria-hidden />
              <blockquote className="mt-5 text-lg leading-relaxed text-ink/80">
                This space is reserved for a genuine client review. Real testimonials will appear here once they've been shared with permission.
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="h-11 w-11 rounded-full bg-sphere" aria-hidden />
                <span><span className="block font-display font-bold text-ink">Client name</span><span className="text-sm text-muted-foreground">Testimonial placeholder {n}</span></span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function PostCard({ p, i }: { p: (typeof posts)[number]; i: number }) {
  return (
    <Link to="/insights/$slug" params={{ slug: p.slug }} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-sky-accent/40 bg-background transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
      <div className={`relative aspect-[16/10] overflow-hidden ${i % 3 === 0 ? "bg-sky-soft" : i % 3 === 1 ? "bg-cta" : "bg-sky-ice"}`}>
        <ServiceArt variant={i} className="absolute inset-0 m-auto h-4/5 w-4/5 transition-transform duration-700 group-hover:scale-110" />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-sky-deep">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold leading-snug text-ink group-hover:text-sky-deep">{p.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
        <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-sky-bright">Read article · {p.readTime} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></p>
      </div>
    </Link>
  );
}

export function InsightsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHead eyebrow="Insights" title={<>Fresh Ideas.<br /><span className="text-gradient">Smarter Marketing.</span></>} />
        <Reveal><Link to="/insights" className="btn-ghost group">All insights <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((p, i) => <Reveal key={p.slug} delay={i * 0.08}><PostCard p={p} i={i} /></Reveal>)}
      </div>
    </section>
  );
}

export function BigCta() {
  const reduce = useReducedMotion();
  return (
    <section className="px-3 pb-24 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-cta px-6 py-24 text-center sm:rounded-[3.5rem] sm:py-36">
        <motion.div animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }} className="absolute -left-24 -top-24 h-80 w-80 rounded-full border-[24px] border-background/20" aria-hidden />
        <motion.div animate={reduce ? {} : { y: [0, -20, 0] }} transition={{ duration: 7, repeat: Infinity }} className="absolute -bottom-16 right-10 h-56 w-56 rounded-full bg-sphere opacity-70" aria-hidden />
        <div className="absolute right-1/4 top-12 h-6 w-6 rounded-full bg-background/50" aria-hidden />
        <Reveal>
          <h2 className="relative font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight text-primary-foreground sm:text-7xl lg:text-8xl">
            Got a big idea?<br />Let's make it bigger.
          </h2>
        </Reveal>
        <Reveal delay={0.1}><p className="relative mx-auto mt-6 max-w-xl text-lg text-sky-ice">Your next chapter of digital growth starts with one conversation.</p></Reveal>
        <Reveal delay={0.2}>
          <Link to="/contact" className="group relative mt-10 inline-flex items-center gap-3 rounded-full bg-background px-8 py-5 text-base font-semibold text-sky-deep shadow-soft transition-transform hover:scale-105">
            Let's Create Something Amazing
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1 group-hover:-rotate-45"><ArrowRight className="h-4 w-4" /></span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
