"use client";

import FadeIn from "./FadeIn";

const bands = [
  { name: "Iggy Pop", note: "the best to ever do it" },
  { name: "Sonic Youth", note: "turns out noise can be music" },
  { name: "Fugazi", note: "15 bucks little man" },
  { name: "The Clash", note: "punk but they actually had talent" },
  { name: "Radiohead", note: "OK Computer is my personality" },
  { name: "Nirvana", note: "yeah everyone says this but theyre good" },
  { name: "Joy Division", note: "certainly a band" },
  { name: "Black Flag", note: "my war is the best punk album ever" },
  { name: "Pixies", note: "where is my mind is overrated but theyre not" },
  { name: "Slint", note: "spiderland. thats it." },
  { name: "My Bloody Valentine", note: "if you hear lyrics youre playing it wrong" },
  { name: "Godspeed You! Black Emperor", note: "end of the world music" },
  { name: "Portishead", note: "trippy but sad" },
  { name: "Massive Attack", note: "mezzanine is perfect fight me" },
];

const playlists = [
  { time: "3am coding", mood: "Radiohead, Godspeed, Slint" },
  { time: "morning cigarette", mood: "Iggy Pop, Clash, Fugazi" },
  { time: "walking home drunk", mood: "Sonic Youth, Joy Division, Massive Attack" },
  { time: "dont want to be alive hours", mood: "Portishead, MBV, Nirvana" },
];

export default function Music() {
  return (
    <section id="music" className="scroll-mt-16 py-20 sm:py-32 md:py-44 border-t border-border/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 sm:gap-16 md:gap-24">
          <FadeIn>
            <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-muted mb-4">
              Music
            </p>
            <h2 className="text-[1.5rem] sm:text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em] mb-4 sm:mb-6">
              What I Listen To
            </h2>
            <p className="text-[13px] sm:text-[14px] font-light leading-[1.85] text-text-secondary max-w-sm">
              if it sounds like the world ending but prettier im probably into
              it. i dont know what half these genres are called. i just like
              how they sound.
            </p>

            <div className="mt-8 sm:mt-10 space-y-2 sm:space-y-3">
              {playlists.map((p) => (
                <div key={p.time} className="py-2 sm:py-3 border-b border-border/30">
                  <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                    {p.time}
                  </p>
                  <p className="text-[12px] sm:text-[13px] font-light text-text-secondary">
                    {p.mood}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-0">
              {bands.map((band, i) => (
                <div
                  key={`${band.name}-${i}`}
                  className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3 sm:py-4 border-b border-border/30 cursor-default"
                >
                  <span className="text-[16px] sm:text-[18px] font-light text-text-primary group-hover:text-white transition-colors duration-300 sm:min-w-[200px]">
                    {band.name}
                  </span>
                  <span className="text-[11px] sm:text-[12px] font-light text-text-muted italic">
                    {band.note}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-10 sm:mt-12 p-5 sm:p-6 border border-border/30">
              <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-3">
                Now Playing
              </p>
              <p className="text-[13px] sm:text-[14px] font-light text-text-secondary">
                probably OK Computer for the thousandth time. or if im feeling
                particularly terrible, Portishead. either way its on repeat
                and im not paying attention to anything else.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
