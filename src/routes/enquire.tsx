import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import carpet from "@/assets/kashmiri-carpet.jpg";
import vesselHero from "@/assets/vessel-hero.jpg";

export const Route = createFileRoute("/enquire")({
  head: () => ({
    meta: [
      { title: "Enquire · Tanmayee Atelier" },
      { name: "description", content: "Begin a conversation with Tanmayee — commissions, press, and private viewings of handcrafted vessels." },
      { property: "og:title", content: "Enquire · Tanmayee Atelier" },
      { property: "og:description", content: "Begin a conversation with our atelier." },
    ],
  }),
  component: Enquire,
});

function Enquire() {
  const [sent, setSent] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden" style={{ background: "var(--wine-deep)" }}>
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: `url(${carpet})`, backgroundSize: "cover" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.15 0.06 22 / 0.7), var(--wine-deep))" }} />
      <div className="absolute inset-0 grain" />

      <nav className="relative z-10 px-8 md:px-16 py-6 flex justify-between items-center">
        <Logo size="sm" />
        <Link to="/" className="font-sans-elegant text-[10px] text-[color:var(--paper)] hover:text-[color:var(--gold)] transition-colors">
          ← Return
        </Link>
      </nav>

      <section className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 px-8 md:px-20 py-16 md:py-24">
        <div className="md:col-span-5 md:col-start-1">
          <p className="font-sans-elegant text-[10px] text-[color:var(--gold)] mb-6">— A Letter</p>
          <h1 className="font-display text-6xl md:text-8xl text-[color:var(--paper)] leading-[0.9]">
            Write to <span className="italic text-[color:var(--gold)]">the atelier.</span>
          </h1>
          <p className="mt-8 font-serif italic text-lg text-[color:var(--paper)]/70 max-w-md">
            Tell us of the vessel that has caught your eye, the room it will rest in, the hour you imagine it in.
          </p>

          <div className="mt-12 hidden md:block max-w-xs aspect-[3/4] overflow-hidden">
            <img src={vesselHero} alt="" className="w-full h-full object-cover animate-slow-zoom" />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          {sent ? (
            <div className="border border-[color:var(--gold)]/40 p-12 text-center animate-fade-up">
              <p className="font-display text-5xl text-[color:var(--gold)] italic mb-4">Received.</p>
              <p className="font-serif italic text-[color:var(--paper)]/70">
                We will write back when the clay is dry.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-8"
            >
              {[
                { label: "Your Name", name: "name", type: "text" },
                { label: "Correspondence", name: "email", type: "email" },
                { label: "Vessel of Interest", name: "vessel", type: "text" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block font-sans-elegant text-[10px] text-[color:var(--gold-soft)] mb-3">{f.label}</label>
                  <input
                    required
                    type={f.type}
                    name={f.name}
                    className="w-full bg-transparent border-b border-[color:var(--gold)]/40 py-3 font-serif text-xl text-[color:var(--paper)] outline-none focus:border-[color:var(--gold)] transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block font-sans-elegant text-[10px] text-[color:var(--gold-soft)] mb-3">A Few Words</label>
                <textarea
                  required
                  rows={5}
                  className="w-full bg-transparent border-b border-[color:var(--gold)]/40 py-3 font-serif text-lg italic text-[color:var(--paper)] outline-none focus:border-[color:var(--gold)] transition-colors resize-none"
                  placeholder="The clay is listening…"
                />
              </div>
              <button
                type="submit"
                className="group relative inline-block mt-6 px-12 py-4 border border-[color:var(--gold)]/60 text-[color:var(--paper)] font-sans-elegant text-xs hover:text-[color:var(--wine-deep)] transition-colors duration-700 overflow-hidden"
              >
                <span className="absolute inset-0 bg-[color:var(--gold)] -translate-x-full group-hover:translate-x-0 transition-transform duration-700" />
                <span className="relative">Send the Letter</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
