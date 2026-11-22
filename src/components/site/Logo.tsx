import { Link } from "@tanstack/react-router";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="ICW Technologies home">
      <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-cta shadow-glow">
        <span className="font-display text-sm font-bold text-primary-foreground">icw</span>
        <span className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-background/40 transition-transform group-hover:scale-150" />
      </span>
      <span className="font-display text-lg font-bold leading-none tracking-tight text-ink">
        ICW<span className="text-sky-bright">.</span>
        <span className="block text-[10px] font-medium uppercase tracking-[0.3em] text-muted-foreground">Technologies</span>
      </span>
    </Link>
  );
}
