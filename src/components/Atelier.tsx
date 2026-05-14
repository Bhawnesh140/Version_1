import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";

import carpet from "@/assets/kashmiri-carpet.jpg";
import jharokha from "@/assets/jharokha.jpg";
import vesselHero from "@/assets/vessel-hero.jpg";
import vesselDark from "@/assets/vessel-dark.jpg";
import vesselGold from "@/assets/vessel-gold.jpg";
import vesselsPair from "@/assets/vessels-pair.jpg";
import peacock from "@/assets/peacock.jpg";
import havelArches from "@/assets/haveli-arches.jpg";
import horseRug from "@/assets/horse-rug.jpg";
import hills from "@/assets/hills.jpg";
import wineFloral from "@/assets/wine-floral.jpg";

/* ---------- Brass cursor glow ---------- */
export function BrassCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let cx = tx, cy = ty;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const tick = () => {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      el.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="brass-cursor hidden md:block" aria-hidden />;
}

/* ---------- Rotating mandala (SVG) ---------- */
export function Mandala({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 24 });
  const inner = Array.from({ length: 12 });
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden>
      <g className="animate-spin-slow" style={{ transformOrigin: "0 0" }}>
        <circle r="180" fill="none" stroke="currentColor" strokeOpacity=".25" />
        <circle r="150" fill="none" stroke="currentColor" strokeOpacity=".15" strokeDasharray="2 6" />
        {petals.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / petals.length) * i})`}>
            <path d="M0,-180 C20,-130 20,-90 0,-60 C-20,-90 -20,-130 0,-180 Z" fill="currentColor" fillOpacity=".18" />
            <circle cx="0" cy="-170" r="2.5" fill="currentColor" fillOpacity=".55" />
          </g>
        ))}
      </g>
      <g className="animate-spin-slower" style={{ transformOrigin: "0 0" }}>
        <circle r="110" fill="none" stroke="currentColor" strokeOpacity=".35" />
        {inner.map((_, i) => (
          <g key={i} transform={`rotate(${(360 / inner.length) * i})`}>
            <path d="M0,-105 L8,-80 L0,-55 L-8,-80 Z" fill="currentColor" fillOpacity=".4" />
          </g>
        ))}
        <circle r="40" fill="none" stroke="currentColor" strokeOpacity=".5" />
        <circle r="6" fill="currentColor" fillOpacity=".6" />
      </g>
    </svg>
  );
}

/* ---------- Marquees ---------- */
export function HorizontalMarquee({
  items, className = "", fast = false, reverse = false,
}: { items: string[]; className?: string; fast?: boolean; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className={`flex whitespace-nowrap marquee-track-x ${fast ? "fast" : ""}`}
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {doubled.map((t, i) => (
          <span key={i} className="px-8 inline-flex items-center gap-8">
            <span>{t}</span>
            <span className="opacity-50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function VerticalMarquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative h-full overflow-hidden">
      <div
        className="flex flex-col marquee-track-y"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {doubled.map((t, i) => (
          <span key={i} className="py-4 block">{t} <span className="opacity-40 mx-2">·</span></span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Kinetic split text ---------- */
function SplitLine({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`split-line inline-block ${className}`}>
      {text.split("").map((c, i) => (
        <span key={i} className="split-char" style={{ transitionDelay: `${i * 18}ms` }}>
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );
}

/* ---------- HERO ---------- */
export function HeroAlive() {
  const [veil, setVeil] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(1, window.scrollY / window.innerHeight);
      setVeil(y);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative min-h-[110vh] overflow-hidden" style={{ background: "var(--wine-deep)" }}>
      {/* Carpet base */}
      <div className="absolute inset-0 opacity-50 animate-slow-zoom"
        style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, oklch(0.18 0.07 22 / 0.55) 0%, oklch(0.15 0.06 22 / 0.95) 75%)" }} />

      {/* Mandala behind type */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vmin] h-[110vmin] text-[color:var(--gold)] opacity-70">
        <Mandala className="w-full h-full" />
      </div>

      {/* Jharokha echo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] max-w-[700px] aspect-[4/5] opacity-25 mix-blend-screen animate-drift">
        <img src={jharokha} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Side vertical marquees */}
      <div className="hidden md:block absolute left-3 top-0 h-full w-6 font-sans-elegant text-[10px] text-[color:var(--gold-soft)]/70">
        <VerticalMarquee items={["क्ले · CLAY", "अग्नि · FIRE", "हस्त · HAND", "मौन · HUSH", "मिट्टी · EARTH", "ताम्मयी · TANMAYEE"]} />
      </div>
      <div className="hidden md:block absolute right-3 top-0 h-full w-6 font-sans-elegant text-[10px] text-[color:var(--gold-soft)]/70">
        <VerticalMarquee reverse items={["VOL. I · MMXXVI", "JAIPUR — IN", "BY APPOINTMENT", "SLOW MADE", "EDITION OF VII", "ATELIER JOURNAL"]} />
      </div>

      {/* Ember vessel */}
      <div className="absolute right-[6%] bottom-[10%] w-[30vw] max-w-[380px] z-10">
        <div className="relative">
          <img src={vesselHero} alt="" className="w-full h-auto" />
          <div className="absolute -inset-12 -z-10 rounded-full blur-3xl opacity-60 animate-ember"
            style={{ background: "var(--gradient-ember)" }} />
        </div>
      </div>

      <div className="absolute inset-0 grain" />

      {/* Top line */}
      <div className="absolute top-24 left-0 right-0 px-8 md:px-20 flex items-center justify-between font-sans-elegant text-[10px] text-[color:var(--gold-soft)] z-10">
        <span>Vol. I · The Earth Remembers</span>
        <span className="hidden md:block">N° 0001 / VII</span>
      </div>

      {/* Kinetic title */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-8 md:px-20 pt-32">
        <Logo size="lg" className="animate-fade-up delay-1 mb-6" />
        <h1 className="font-display text-[color:var(--paper)] leading-[0.82] mt-4 max-w-[1400px]">
          <span className="block text-[18vw] md:text-[14vw]">
            <SplitLine text="VESSELS" />
          </span>
          <span className="block text-[10vw] md:text-[7vw] italic font-serif text-[color:var(--gold)] pl-[12vw]">
            <SplitLine text="of stillness" />
          </span>
          <span className="block text-[14vw] md:text-[11vw] pl-[6vw]">
            <SplitLine text="& soil." />
          </span>
        </h1>

        <div className="mt-12 max-w-sm animate-fade-up delay-5">
          <div className="h-px w-16 bg-[color:var(--gold)] mb-5 animate-line-grow" />
          <p className="font-serif italic text-[color:var(--paper)]/75 text-lg leading-relaxed">
            A quiet correspondence between hand, fire, and the long memory of the Indian earth.
          </p>
        </div>
      </div>

      {/* Veil lifting on scroll */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40vh] z-20"
        style={{
          transform: `translateY(${-veil * 100}%)`,
          transition: "transform 200ms linear",
          background: "linear-gradient(180deg, transparent, var(--paper) 60%)",
        }}
      />

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans-elegant text-[9px] text-[color:var(--gold-soft)]/70 animate-drift z-30">
        ↓ lift the veil
      </div>
    </section>
  );
}

/* ---------- Maroon ticker ---------- */
export function MaroonTicker({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="relative py-5 border-y border-[color:var(--gold)]/20 font-display italic text-3xl md:text-5xl text-[color:var(--paper)]"
      style={{ background: "var(--wine-deep)" }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover" }} />
      <div className="relative">
        <HorizontalMarquee items={items} reverse={reverse} />
      </div>
    </div>
  );
}

/* ---------- Pinboard collage ---------- */
export function Pinboard() {
  const cards = [
    { img: peacock, label: "peacock at noon", rot: -6, w: "w-56 md:w-72", t: "top-[6%]", l: "left-[4%]" },
    { img: vesselDark, label: "mitti · I", rot: 4, w: "w-44 md:w-60", t: "top-[14%]", l: "left-[28%]" },
    { img: jharokha, label: "jharokha", rot: -3, w: "w-52 md:w-64", t: "top-[2%]", l: "left-[52%]" },
    { img: vesselGold, label: "surya · II", rot: 7, w: "w-48 md:w-56", t: "top-[10%]", l: "left-[76%]" },
    { img: havelArches, label: "haveli arches", rot: -5, w: "w-64 md:w-80", t: "top-[44%]", l: "left-[8%]" },
    { img: wineFloral, label: "scarlet bloom", rot: 3, w: "w-40 md:w-52", t: "top-[40%]", l: "left-[36%]" },
    { img: horseRug, label: "draped horse", rot: -4, w: "w-56 md:w-72", t: "top-[50%]", l: "left-[54%]" },
    { img: hills, label: "hush of hills", rot: 6, w: "w-44 md:w-56", t: "top-[46%]", l: "left-[78%]" },
    { img: vesselsPair, label: "yugma · III", rot: -8, w: "w-52 md:w-64", t: "top-[78%]", l: "left-[18%]" },
    { img: vesselHero, label: "mauna · IV", rot: 5, w: "w-48 md:w-60", t: "top-[80%]", l: "left-[60%]" },
  ];
  return (
    <section className="relative py-32 px-4 md:px-10 overflow-hidden" style={{ background: "var(--paper)" }}>
      <div className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover" }} />
      <div className="relative max-w-[1500px] mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-sans-elegant text-[10px] text-[color:var(--gold)] mb-3">— Pinboard</p>
            <h2 className="font-display text-5xl md:text-7xl text-[color:var(--wine)] leading-none">
              The atelier <span className="italic">in scraps.</span>
            </h2>
          </div>
          <p className="hidden md:block font-serif italic text-[color:var(--moss)] max-w-xs text-right">
            torn pages, pressed petals, wet clay on the thumb.
          </p>
        </div>

        <div className="relative h-[1400px] md:h-[1100px]">
          {cards.map((c, i) => (
            <figure
              key={i}
              className={`absolute ${c.w} ${c.t} ${c.l} tilt-card bg-[color:var(--paper)] p-2 pb-8 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.35)]`}
              style={{ transform: `rotate(${c.rot}deg)` }}
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[color:var(--wine)] shadow" />
              <img src={c.img} alt={c.label} loading="lazy" className="w-full h-auto block" />
              <figcaption className="font-display italic text-[color:var(--wine)] text-lg pt-2 text-center">
                {c.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Sticky horizontal 4-chapter theater ---------- */
type Chapter = { id: string; title: string; deva: string; subtitle: string; body: string; img: string; tone: string };

const CHAPTERS: Chapter[] = [
  { id: "earth", title: "Earth", deva: "मिट्टी", subtitle: "I · Of red soil & memory",
    body: "We dig where our grandmothers dug. The clay arrives heavy with rain, river, and rust — already half a vessel.",
    img: havelArches, tone: "var(--wine-deep)" },
  { id: "hand", title: "Hand", deva: "हस्त", subtitle: "II · The slow turning",
    body: "Twelve fingers, one wheel. The form is coaxed, not commanded — a long, wordless conversation between thumb and clay.",
    img: vesselsPair, tone: "var(--moss)" },
  { id: "fire", title: "Fire", deva: "अग्नि", subtitle: "III · The kiln keeps secrets",
    body: "Smoke writes its signature in soot and gold. Every vessel comes out of the fire as someone we have not met before.",
    img: vesselGold, tone: "var(--wine)" },
  { id: "hush", title: "Hush", deva: "मौन", subtitle: "IV · The vessel waits",
    body: "And then — silence. The vessel is set on a sill, and the room arranges itself around it.",
    img: vesselDark, tone: "#1a0a0c" },
];

export function Theater() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const track = trackRef.current!;
    const onScroll = () => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      const distance = track.scrollWidth - window.innerWidth;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={wrapRef} className="relative" style={{ height: `${CHAPTERS.length * 100}vh`, background: "var(--wine-deep)" }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Chapter index */}
        <div className="absolute top-8 left-0 right-0 z-30 px-8 md:px-16 flex items-center justify-between font-sans-elegant text-[10px] text-[color:var(--gold-soft)]">
          <span>The Theater · Four Chapters</span>
          <span className="flex gap-6">
            {CHAPTERS.map((c, i) => (
              <span key={c.id} className="opacity-70">0{i + 1} · {c.title}</span>
            ))}
          </span>
        </div>

        <div ref={trackRef} className="flex h-full will-change-transform" style={{ width: `${CHAPTERS.length * 100}vw` }}>
          {CHAPTERS.map((c, i) => (
            <article key={c.id} className="relative h-full w-screen flex-shrink-0 overflow-hidden" style={{ background: c.tone }}>
              <div className="absolute inset-0 opacity-40" style={{ backgroundImage: `url(${c.img})`, backgroundSize: "cover", backgroundPosition: "center" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, oklch(0.15 0.06 22 / 0.85) 0%, oklch(0.15 0.06 22 / 0.4) 60%, transparent 100%)" }} />
              <div className="absolute inset-0 grain" />

              {/* Mandala accent */}
              <div className="absolute -right-40 -bottom-40 w-[80vmin] h-[80vmin] text-[color:var(--gold)] opacity-30">
                <Mandala className="w-full h-full" />
              </div>

              <div className="relative h-full grid grid-cols-12 gap-6 px-8 md:px-20 items-center">
                <div className="col-span-12 md:col-span-7 md:col-start-1 max-w-2xl">
                  <p className="font-deva text-7xl md:text-9xl text-[color:var(--gold)] leading-none">{c.deva}</p>
                  <p className="font-sans-elegant text-[10px] text-[color:var(--gold-soft)] mt-6 mb-4">{c.subtitle}</p>
                  <h3 className="font-display text-[16vw] md:text-[10vw] leading-[0.82] text-[color:var(--paper)]">
                    {c.title}<span className="text-[color:var(--gold)]">.</span>
                  </h3>
                  <p className="mt-8 font-serif italic text-xl md:text-2xl text-[color:var(--paper)]/80 leading-relaxed">
                    {c.body}
                  </p>
                </div>
                <div className="hidden md:block col-span-4 col-start-9">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={c.img} alt={c.title} className="w-full h-full object-cover animate-slow-zoom" />
                  </div>
                  <p className="font-sans-elegant text-[9px] text-[color:var(--gold-soft)] mt-4">Plate 0{i + 1}</p>
                </div>
              </div>

              {/* Chapter number watermark */}
              <span className="absolute bottom-8 left-8 font-display text-[18vw] md:text-[14vw] leading-none text-[color:var(--paper)]/[0.04] pointer-events-none">
                0{i + 1}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Carpet coda ---------- */
export function CarpetCoda() {
  return (
    <section className="relative h-[90vh] overflow-hidden" style={{ background: "var(--wine-deep)" }}>
      <div className="absolute inset-0 animate-slow-zoom"
        style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent, oklch(0.15 0.06 22 / 0.95))" }} />
      <div className="absolute inset-0 grain" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-8">
        <p className="font-deva text-6xl md:text-8xl text-[color:var(--gold)] mb-8 animate-drift">तन्मयी</p>
        <p className="font-display italic text-3xl md:text-5xl text-[color:var(--paper)]/85 max-w-3xl leading-tight">
          and the room — at last — fell into rhyme with the vessel.
        </p>
        <div className="mt-10 h-px w-32 bg-[color:var(--gold)]/60" />
        <p className="mt-6 font-sans-elegant text-[10px] text-[color:var(--gold-soft)]/80">— Coda · End of Vol. I</p>

        <Link to="/enquire"
          className="group relative inline-block mt-12 px-12 py-4 border border-[color:var(--gold)]/60 text-[color:var(--paper)] font-sans-elegant text-xs hover:text-[color:var(--wine-deep)] transition-colors duration-700 overflow-hidden">
          <span className="absolute inset-0 bg-[color:var(--gold)] -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
          <span className="relative">Begin a Conversation</span>
        </Link>
      </div>
    </section>
  );
}

/* helper passthrough so index doesn't import children directly */
export function Section({ children }: { children: ReactNode }) { return <>{children}</>; }
