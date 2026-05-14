import { useState, useEffect } from "react";
import { Logo } from "./Logo";

export function Intro({ onEnter }: { onEnter: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const handle = () => {
    setLeaving(true);
    setTimeout(onEnter, 1100);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] overflow-hidden transition-all duration-1000 ${leaving ? "opacity-0 scale-105" : "opacity-100"}`}
      style={{ background: "var(--wine-deep)" }}
    >
      {/* Carpet pattern faint */}
      <div className="absolute inset-0 carpet-bg opacity-40" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 0%, oklch(0.15 0.07 22 / 0.85) 70%, oklch(0.12 0.06 22) 100%)" }} />

      {/* Smoke layers */}
      <div className="absolute -top-1/3 -left-1/4 w-[80vw] h-[80vw] rounded-full animate-smoke"
        style={{ background: "radial-gradient(circle, oklch(0.66 0.1 70 / 0.18), transparent 60%)" }} />
      <div className="absolute -bottom-1/3 -right-1/4 w-[70vw] h-[70vw] rounded-full animate-smoke" style={{ animationDelay: "3s", background: "radial-gradient(circle, oklch(0.55 0.07 100 / 0.18), transparent 60%)" }} />

      {/* Grain */}
      <div className="absolute inset-0 grain" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
        {mounted && (
          <>
            <p className="font-sans-elegant text-[10px] md:text-xs text-[color:var(--gold-soft)] mb-10 animate-fade-up delay-1">
              An Artisan Atelier · Est. in Earth & Fire
            </p>

            <div className="animate-seal-in delay-2">
              <Logo size="xl" />
            </div>

            <div className="mt-6 h-px w-40 bg-gradient-to-r from-transparent via-[color:var(--gold)] to-transparent animate-line-grow" />

            <p className="mt-8 font-serif italic text-lg md:text-xl text-[color:var(--paper)]/70 max-w-md text-center animate-fade-up delay-3">
              Where clay remembers the hand that shaped it.
            </p>

            <button
              onClick={handle}
              className="group relative mt-16 px-12 py-4 border border-[color:var(--gold)]/60 text-[color:var(--paper)] font-sans-elegant text-xs hover:text-[color:var(--wine-deep)] transition-colors duration-700 animate-fade-up delay-5 overflow-hidden"
            >
              <span className="absolute inset-0 bg-[color:var(--gold)] -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
              <span className="relative">Explore the Atelier</span>
            </button>

            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-sans-elegant text-[9px] text-[color:var(--gold-soft)]/60 animate-fade-up delay-5">
              Handcrafted in India
            </p>
          </>
        )}
      </div>
    </div>
  );
}
