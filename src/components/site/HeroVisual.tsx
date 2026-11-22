import { motion, useReducedMotion } from "framer-motion";
import { Heart, Instagram, Linkedin, MousePointer2, Play, Search, TrendingUp, Youtube } from "lucide-react";

const float = (d: number, reduce: boolean | null) =>
  reduce ? {} : { animate: { y: [0, -12, 0] }, transition: { duration: 6 + d, repeat: Infinity, ease: "easeInOut" as const, delay: d } };

export function HeroVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden>
      {/* orbits */}
      <div className="absolute inset-[6%] rounded-full border border-dashed border-sky/40 animate-spin-slow" />
      <div className="absolute inset-[20%] rounded-full border border-dashed border-sky-accent/50" />
      {/* glow */}
      <div className="absolute inset-[18%] rounded-full bg-sky-accent/40 blur-3xl" />
      {/* big sphere */}
      <motion.div {...float(0, reduce)} className="absolute right-[6%] top-[4%] h-28 w-28 rounded-full bg-sphere shadow-glow sm:h-36 sm:w-36" />
      <motion.div {...float(1.5, reduce)} className="absolute bottom-[8%] left-[2%] h-16 w-16 rounded-full bg-sphere opacity-80" />
      {/* ring */}
      <motion.div {...float(0.8, reduce)} className="absolute left-[8%] top-[10%] h-20 w-20 rounded-full border-[10px] border-sky-accent/70 shadow-soft" />

      {/* main browser window */}
      <motion.div {...float(0.3, reduce)} className="glass absolute left-[12%] top-[22%] w-[68%] rounded-3xl p-3 shadow-soft">
        <div className="flex items-center gap-1.5 px-1 pb-2">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-accent" /><span className="h-2.5 w-2.5 rounded-full bg-sky" /><span className="h-2.5 w-2.5 rounded-full bg-sky-bright" />
          <span className="ml-2 h-4 flex-1 rounded-full bg-sky-soft" />
        </div>
        <div className="rounded-2xl bg-background p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Growth overview</p>
              <p className="font-display text-xl font-bold text-ink">Illustrative</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-sky-soft px-2 py-1 text-[10px] font-semibold text-sky-deep"><TrendingUp className="h-3 w-3" /> trend</span>
          </div>
          <svg viewBox="0 0 240 90" className="mt-3 w-full">
            <defs>
              <linearGradient id="hg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--sky)" stopOpacity=".45" />
                <stop offset="100%" stopColor="var(--sky)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 80 C30 75 45 60 70 62 S110 40 135 44 S180 18 205 20 S230 8 240 6 L240 90 L0 90Z" fill="url(#hg)" />
            <motion.path
              d="M0 80 C30 75 45 60 70 62 S110 40 135 44 S180 18 205 20 S230 8 240 6"
              fill="none" stroke="var(--sky-bright)" strokeWidth="3" strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
            />
          </svg>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[60, 85, 45].map((h, i) => (
              <div key={i} className="rounded-xl bg-sky-ice p-2">
                <div className="h-10 overflow-hidden rounded-md bg-sky-soft"><motion.div initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 1 + i * 0.15, duration: 0.8 }} className="mt-auto w-full rounded-md bg-cta" style={{ marginTop: `${100 - h}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* social post card */}
      <motion.div {...float(1.1, reduce)} className="glass absolute right-[0%] top-[46%] w-[40%] rounded-2xl p-2.5 shadow-soft">
        <div className="aspect-[4/3] rounded-xl bg-cta p-2"><div className="h-full rounded-lg bg-[radial-gradient(circle_at_30%_30%,var(--sky-ice),transparent_60%)]" /></div>
        <div className="mt-2 flex items-center justify-between px-1">
          <span className="flex items-center gap-1 text-[10px] font-semibold text-sky-deep"><Heart className="h-3 w-3 fill-sky-bright text-sky-bright" /> engage</span>
          <span className="h-1.5 w-10 rounded-full bg-sky-soft" />
        </div>
      </motion.div>

      {/* search pill */}
      <motion.div {...float(2, reduce)} className="glass absolute bottom-[14%] left-[16%] flex items-center gap-2 rounded-full px-4 py-2.5 shadow-soft">
        <Search className="h-4 w-4 text-sky-bright" />
        <span className="text-xs font-medium text-ink">your brand, found first</span>
      </motion.div>

      {/* social icons */}
      {[
        { I: Instagram, c: "left-[0%] top-[42%]", d: 0.4 },
        { I: Linkedin, c: "right-[30%] top-[6%]", d: 1.2 },
        { I: Youtube, c: "right-[6%] bottom-[16%]", d: 2.2 },
        { I: Play, c: "left-[46%] bottom-[2%]", d: 1.7 },
      ].map(({ I, c, d }, i) => (
        <motion.span key={i} {...float(d, reduce)} className={`glass absolute grid h-12 w-12 place-items-center rounded-full shadow-soft ${c}`}>
          <I className="h-5 w-5 text-sky-deep" />
        </motion.span>
      ))}

      {/* cursor */}
      <motion.div
        className="absolute left-[58%] top-[60%]"
        animate={reduce ? {} : { x: [0, 30, -10, 0], y: [0, -20, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <MousePointer2 className="h-7 w-7 fill-ink text-background drop-shadow-lg" />
        <span className="ml-5 mt-1 inline-block rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold text-background">you</span>
      </motion.div>
    </div>
  );
}
