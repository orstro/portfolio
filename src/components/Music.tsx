"use client";

import FadeIn from "./FadeIn";

const bands = [
  { name: "Iggy Pop", note: "raw energy, unmatched influence" },
  { name: "Sonic Youth", note: "noise as an art form" },
  { name: "Fugazi", note: "independent done right" },
  { name: "The Clash", note: "punk with range and depth" },
  { name: "Radiohead", note: "OK Computer changed everything" },
  { name: "Nirvana", note: "defining a generation" },
  { name: "Joy Division", note: "atmosphere in its purest form" },
  { name: "Black Flag", note: "my war is the best punk album" },
  { name: "Pixies", note: "where is my mind is overrated, the band is not" },
  { name: "Slint", note: "spiderland. that's it." },
  { name: "My Bloody Valentine", note: "texture over lyrics, always" },
  { name: "Godspeed You! Black Emperor", note: "cinematic post-rock at its finest" },
  { name: "Portishead", note: "trip-hop done perfectly" },
  { name: "Massive Attack", note: "mezzanine is a flawless album" },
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
              mostly post-punk, shoegaze, and trip-hop. if it&apos;s atmospheric
              and layered, i&apos;m probably into it.
            </p>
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
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
