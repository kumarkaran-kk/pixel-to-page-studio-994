import { Link } from "@tanstack/react-router";
import { ArrowUp, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { services } from "@/content/services";
import { navLinks } from "./Nav";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-sky-soft/70 pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-2xl font-bold leading-tight text-ink">Ideas That Inspire.<br /><span className="text-gradient">Strategies That Deliver.</span></p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              ICW Technologies is a full-service digital marketing agency bringing strategy, creativity and technology together under one roof.
            </p>
            <div className="mt-6 flex gap-2" aria-label="Social media (links coming soon)">
              {[Instagram, Linkedin, Facebook, Youtube].map((Icon, i) => (
                <span key={i} title="Social link coming soon" className="grid h-10 w-10 place-items-center rounded-full border border-sky-accent/60 bg-background text-sky-deep">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-deep">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((l) => (
                <li key={l.to}><Link to={l.to} className="underline-anim text-ink/80 hover:text-ink">{l.label}</Link></li>
              ))}
              <li><Link to="/contact" className="underline-anim text-ink/80 hover:text-ink">Contact</Link></li>
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-deep">Services</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className="underline-anim text-ink/70 hover:text-ink">{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-deep">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>Email: to be confirmed</li>
              <li>Phone: to be confirmed</li>
              <li>Location: to be confirmed</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sky-accent/40 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ICW Technologies. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-ink">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-ink">Terms of Service</Link>
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 font-medium text-sky-deep shadow-soft">
              Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[18vw] font-bold leading-[0.8] tracking-tighter text-gradient opacity-30">
        ICW Technologies
      </p>
    </footer>
  );
}
