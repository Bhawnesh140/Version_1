import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Intro } from "@/components/Intro";
import { Reveal } from "@/components/Reveal";
import {
  BrassCursor,
  HeroAlive,
  MaroonTicker,
  Pinboard,
  Theater,
  CarpetCoda,
} from "@/components/Atelier";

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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tanmayee · Handcrafted Vessels & Artisan Pottery" },
      { name: "description", content: "Tanmayee — an immersive Indo-western artisan atelier of handcrafted clay vessels, rooted in Indian heritage and editorial luxury." },
      { property: "og:title", content: "Tanmayee · Artisan Atelier" },
      { property: "og:description", content: "An immersive gallery of handcrafted clay vessels rooted in Indian heritage." },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && <Intro onEnter={() => setEntered(true)} />}
      {entered && <Site />}
    </>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-8 md:px-16 py-6 flex items-center justify-between mix-blend-difference">
      <Logo size="sm" />
      <div className="hidden md:flex gap-10 font-sans-elegant text-[10px] text-[color:var(--paper)]">
        <a href="#vessels" className="hover:text-[color:var(--gold)] transition-colors">Vessels</a>
        <a href="#atelier" className="hover:text-[color:var(--gold)] transition-colors">Atelier</a>
        <a href="#heritage" className="hover:text-[color:var(--gold)] transition-colors">Heritage</a>
        <Link to="/enquire" className="hover:text-[color:var(--gold)] transition-colors">Enquire</Link>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden" style={{ background: "var(--wine-deep)" }}>
      {/* Carpet background, multiple layers */}
      <div
        className="absolute inset-0 opacity-60 animate-slow-zoom"
        style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.18 0.07 22 / 0.4) 0%, oklch(0.18 0.07 22 / 0.85) 70%, var(--wine-deep) 100%)" }} />

      {/* Jharokha frame floating */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[68vw] max-w-[820px] aspect-[4/5] opacity-40 mix-blend-luminosity animate-drift">
        <img src={jharokha} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Hero vessel offset */}
      <div className="absolute right-[6%] bottom-[8%] w-[36vw] max-w-[460px] animate-fade-up delay-3">
        <div className="relative">
          <img src={vesselHero} alt="Handcrafted clay vessel" className="w-full h-auto" />
          <div className="absolute -inset-10 -z-10 rounded-full blur-3xl opacity-50" style={{ background: "var(--gradient-ember)" }} />
        </div>
      </div>

      {/* Floating peacock feather hint - using peacock crop */}
      <div className="hidden lg:block absolute left-[3%] top-[18%] w-44 h-44 rounded-full overflow-hidden opacity-30 animate-drift" style={{ animationDelay: "2s" }}>
        <img src={peacock} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="absolute inset-0 grain" />

      {/* Text */}
      <div className="relative z-10 min-h-screen flex flex-col justify-center px-8 md:px-20 pt-32">
        <p className="font-sans-elegant text-[10px] text-[color:var(--gold-soft)] mb-6 animate-fade-up delay-1">
          Vol. I · The Earth Remembers
        </p>
        <Logo size="lg" className="animate-fade-up delay-2 mb-2" />
        <h1 className="font-display text-[14vw] md:text-[10vw] leading-[0.85] text-[color:var(--paper)] mt-8 max-w-5xl animate-fade-up delay-3">
          Vessels<br />
          <span className="italic font-serif text-[color:var(--gold)] pl-[10vw] block">of stillness</span>
          <span className="block pl-[4vw]">&amp; soil.</span>
        </h1>

        <div className="mt-16 max-w-sm animate-fade-up delay-5">
          <div className="h-px w-16 bg-[color:var(--gold)] mb-5" />
          <p className="font-serif italic text-[color:var(--paper)]/75 text-lg leading-relaxed">
            A quiet correspondence between hand, fire, and the long memory of the Indian earth.
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-sans-elegant text-[9px] text-[color:var(--gold-soft)]/70 animate-drift">
        ↓ scroll slowly
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section id="atelier" className="relative py-32 md:py-48 px-8 md:px-20 overflow-hidden" style={{ background: "var(--paper)" }}>
      <div
        className="absolute -top-40 -right-40 w-[60vw] h-[60vw] opacity-20"
        style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover", maskImage: "radial-gradient(circle, black 30%, transparent 70%)" }}
      />
      <div className="grid grid-cols-12 gap-6">
        <Reveal className="col-span-12 md:col-span-5 md:col-start-2">
          <p className="font-sans-elegant text-[10px] text-[color:var(--gold)] mb-6">— A Whisper</p>
          <h2 className="font-display text-5xl md:text-7xl leading-[0.95] text-[color:var(--wine)]">
            We do not make<br />
            <span className="italic">objects.</span>
          </h2>
        </Reveal>
        <Reveal delay={300} className="col-span-12 md:col-span-4 md:col-start-8 md:mt-40">
          <p className="font-serif text-xl md:text-2xl leading-relaxed text-[color:var(--moss)] italic">
            We coax forms from clay the way an old story coaxes silence — slowly, with reverence, until the room listens.
          </p>
          <div className="mt-10 h-px w-24 bg-[color:var(--gold)]" />
        </Reveal>
      </div>
    </section>
  );
}

function VesselsGallery() {
  const items = [
    { img: vesselDark, title: "Mitti", subtitle: "I · The Black Earth", note: "Smoke-fired stoneware, hand-thrown" },
    { img: vesselGold, title: "Surya", subtitle: "II · The Gilded Hour", note: "Brass leaf on terracotta" },
    { img: vesselsPair, title: "Yugma", subtitle: "III · The Pair", note: "Wood-ash glaze, twin form" },
    { img: vesselHero, title: "Mauna", subtitle: "IV · The Silence", note: "Burnished black clay" },
  ];

  return (
    <section id="vessels" className="relative py-32 md:py-48 overflow-hidden" style={{ background: "var(--wine-deep)" }}>
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `url(${wineFloral})`, backgroundSize: "cover" }} />
      <div className="absolute inset-0 grain" />

      <div className="relative px-8 md:px-20 mb-24">
        <Reveal>
          <p className="font-sans-elegant text-[10px] text-[color:var(--gold)] mb-4">The Collection</p>
          <h2 className="font-display text-6xl md:text-9xl text-[color:var(--paper)] leading-none">
            <span className="italic font-serif text-[color:var(--gold-soft)]">Four</span> vessels,
            <br />
            <span className="pl-[10vw] block">one fire.</span>
          </h2>
        </Reveal>
      </div>

      {/* Asymmetric grid */}
      <div className="relative px-6 md:px-16 grid grid-cols-12 gap-x-4 gap-y-24 md:gap-y-40">
        {items.map((it, i) => {
          const layouts = [
            "col-span-10 md:col-span-5 md:col-start-2",
            "col-span-9 col-start-4 md:col-span-4 md:col-start-8 md:-mt-32",
            "col-span-11 col-start-2 md:col-span-6 md:col-start-2",
            "col-span-10 col-start-3 md:col-span-4 md:col-start-9 md:-mt-48",
          ];
          return (
            <Reveal key={it.title} delay={i * 100} className={`${layouts[i]} group`}>
              <VesselCard {...it} index={i + 1} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function VesselCard({ img, title, subtitle, note, index }: { img: string; title: string; subtitle: string; note: string; index: number }) {
  return (
    <div className="relative">
      <div className="relative overflow-hidden aspect-[3/4] bg-[color:var(--wine)]">
        <img
          src={img}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[2500ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 transition-opacity duration-700 opacity-0 group-hover:opacity-100" style={{ background: "linear-gradient(180deg, transparent 40%, oklch(0.18 0.07 22 / 0.85))" }} />
        <span className="absolute top-4 left-4 font-sans-elegant text-[10px] text-[color:var(--gold-soft)]">№ 0{index}</span>
      </div>
      <div className="mt-6 flex items-end justify-between gap-4">
        <div>
          <p className="font-sans-elegant text-[10px] text-[color:var(--gold)]">{subtitle}</p>
          <h3 className="font-display text-4xl md:text-5xl text-[color:var(--paper)] mt-1">{title}</h3>
          <p className="font-serif italic text-[color:var(--paper)]/60 text-sm mt-2">{note}</p>
        </div>
        <Link
          to="/enquire"
          className="shrink-0 font-sans-elegant text-[10px] text-[color:var(--gold)] border-b border-[color:var(--gold)]/40 pb-1 hover:text-[color:var(--paper)] hover:border-[color:var(--paper)] transition-colors"
        >
          Know More →
        </Link>
      </div>
    </div>
  );
}

function Heritage() {
  return (
    <section id="heritage" className="relative py-32 md:py-48 px-6 md:px-16 overflow-hidden" style={{ background: "var(--paper)" }}>
      <div className="grid grid-cols-12 gap-4 md:gap-6 items-center">
        {/* Big arches photo */}
        <Reveal className="col-span-12 md:col-span-6 md:col-start-1 relative">
          <div className="relative aspect-[3/4] overflow-hidden">
            <img src={havelArches} alt="Haveli arches at night" loading="lazy" className="w-full h-full object-cover animate-slow-zoom" />
            <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, oklch(0.28 0.09 20 / 0.4))" }} />
          </div>
          <p className="absolute -bottom-6 left-6 font-display text-7xl md:text-9xl text-[color:var(--wine)] italic">haveli.</p>
        </Reveal>

        {/* Text + small image */}
        <div className="col-span-12 md:col-span-5 md:col-start-8 space-y-12">
          <Reveal>
            <p className="font-sans-elegant text-[10px] text-[color:var(--gold)] mb-6">— Heritage</p>
            <h2 className="font-display text-5xl md:text-7xl text-[color:var(--wine)] leading-[0.95]">
              From the courtyards <span className="italic">of</span> a forgotten kingdom.
            </h2>
            <p className="mt-8 font-serif italic text-lg text-[color:var(--moss)] max-w-md">
              Every vessel carries a fragment of an old wall — sandstone, soot, monsoon rain on red earth.
            </p>
          </Reveal>

          <Reveal delay={200} className="md:translate-x-12">
            <div className="relative aspect-[4/5] overflow-hidden max-w-xs">
              <img src={peacock} alt="Peacock at a Mughal arch" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Atmosphere() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden" style={{ background: "var(--moss)" }}>
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover", mixBlendMode: "overlay" }} />
      <div className="absolute inset-0 grain" />

      <div className="relative grid grid-cols-12 gap-4 px-6 md:px-12 items-center">
        <Reveal className="col-span-7 md:col-span-5 md:col-start-2">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img src={horseRug} alt="Black horse draped in carpet" loading="lazy" className="w-full h-full object-cover animate-slow-zoom" />
          </div>
        </Reveal>

        <Reveal delay={200} className="col-span-12 md:col-span-5 md:col-start-7 md:-mt-24">
          <p className="font-display italic text-4xl md:text-6xl text-[color:var(--paper)] leading-[1.1]">
            "Slowness is a kind of luxury we have forgotten how to wear."
          </p>
          <p className="mt-8 font-sans-elegant text-[10px] text-[color:var(--gold-soft)]">— from the atelier journal</p>
        </Reveal>

        <Reveal delay={300} className="col-span-7 col-start-6 md:col-span-3 md:col-start-9 mt-12 md:mt-0">
          <div className="relative aspect-square overflow-hidden">
            <img src={hills} alt="Lone sheep on green hills" loading="lazy" className="w-full h-full object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-40 md:py-56 px-8 md:px-20 overflow-hidden text-center" style={{ background: "var(--wine-deep)" }}>
      <div className="absolute inset-0 opacity-50" style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent, oklch(0.18 0.07 22 / 0.9))" }} />
      <div className="absolute inset-0 grain" />

      <Reveal className="relative">
        <p className="font-sans-elegant text-[10px] text-[color:var(--gold)] mb-8">Commissions · Press · Conversations</p>
        <h2 className="font-display text-6xl md:text-9xl text-[color:var(--paper)] leading-[0.9]">
          Step into <span className="italic text-[color:var(--gold)]">the atelier.</span>
        </h2>
        <p className="mt-8 font-serif italic text-xl text-[color:var(--paper)]/70 max-w-xl mx-auto">
          We craft to order, in small numbers, and only when the clay agrees.
        </p>

        <Link
          to="/enquire"
          className="group relative inline-block mt-12 px-14 py-5 border border-[color:var(--gold)]/60 text-[color:var(--paper)] font-sans-elegant text-xs hover:text-[color:var(--wine-deep)] transition-colors duration-700 overflow-hidden"
        >
          <span className="absolute inset-0 bg-[color:var(--gold)] -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
          <span className="relative">Begin a Conversation</span>
        </Link>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative py-16 px-8 md:px-20" style={{ background: "var(--wine-deep)" }}>
      <div className="border-t border-[color:var(--gold)]/20 pt-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <Logo size="md" />
          <p className="mt-4 font-serif italic text-[color:var(--paper)]/50 text-sm max-w-xs">
            An artisan atelier of clay vessels, made slowly, in India.
          </p>
        </div>
        <div className="font-sans-elegant text-[10px] text-[color:var(--paper)]/60 space-y-2">
          <p>Studio · Jaipur, IN</p>
          <p>By appointment only</p>
          <p className="text-[color:var(--gold)]">© Tanmayee MMXXVI</p>
        </div>
      </div>
    </footer>
  );
}

function Site() {
  return (
    <main className="relative animate-fade-up">
      <BrassCursor />
      <Nav />
      <HeroAlive />
      <MaroonTicker items={[
        "हस्तनिर्मित · handmade in small numbers",
        "edition of vii",
        "मिट्टी से अग्नि तक · from earth to fire",
        "by appointment · jaipur",
        "वॉल्यूम I · the earth remembers",
      ]} />
      <Manifesto />
      <Pinboard />
      <MaroonTicker reverse items={[
        "चार अध्याय · four chapters",
        "earth · hand · fire · hush",
        "मौन में आकार · form in silence",
        "atelier journal — entry 0001",
      ]} />
      <Theater />
      <MaroonTicker items={[
        "the vessel waits",
        "मौन · hush",
        "slow made, slow seen",
        "तन्मयी · tanmayee",
      ]} />
      <VesselsGallery />
      <Heritage />
      <Atmosphere />
      <CTA />
      <CarpetCoda />
      <Footer />
    </main>
  );
}
