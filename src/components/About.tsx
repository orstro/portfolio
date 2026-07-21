"use client";

import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 py-20 sm:py-32 md:py-44">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 sm:gap-16 md:gap-24">
          <FadeIn>
            <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-muted mb-4">
              About
            </p>
            <h2 className="text-[1.5rem] sm:text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em]">
              nullsec8
            </h2>
            <p className="mt-3 text-[11px] sm:text-[12px] font-light tracking-[0.1em] uppercase text-text-muted">
              17 / CS student / builder
            </p>

            <div className="mt-6 sm:mt-8 flex flex-row items-center sm:items-start gap-2 sm:gap-4">
              <img
                src="/smoke.gif"
                alt=""
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 object-contain"
              />
              <img
                src="/vodka.gif"
                alt=""
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 object-contain"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-4 sm:space-y-6 text-[14px] sm:text-[15px] font-light leading-[1.85] text-text-secondary">
              <p>
                im 17 and im in CS class and we literally learned what a variable
                is this week. meanwhile im building an OS in C on my second
                monitor. not because im smart its just that i spend all my time
                on computers so eventually you pick stuff up.
              </p>
              <p>
                mini-os is on my desktop rn. it boots, it prints stuff, it
                crashes sometimes. i didnt make it for school or for anyone to
                see. i just wanted to know how an OS works and nobody was gonna
                show me so i figured it out myself. youtube and docs and a LOT
                of trial and error.
              </p>
              <p>
                been on a computer for as long as i remember. like genuinely.
                my earliest memory is staring at a windows XP loading screen and
                being fascinated by it. most kids were playing outside. i was
                watching progress bars.
              </p>
              <p>
                i smoke too much and i drink too much and im pretty sure thats
                not great for a 17 year old but idk its just how it is. code
                doesnt write itself at 2am and energy drinks stopped working
                a long time ago.
              </p>
              <p>
                trainspotting is my favorite movie. renton is basically me except
                he has friends and i have a github. the whole choose life thing
                hits different when you're 17 and already tired of everything.
                still here though. still building stuff. mostly because i dont
                know what else to do.
              </p>
              <p>
                i build games, write game scripts, made a browser VM that runs
                linux in a tab, got a shell manager, physics sim, hacking tool,
                voice chat over terminal, and a whole marketplace for selling
                hardware. i dont sleep much.
              </p>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-x-6 sm:gap-x-12 gap-y-4 sm:gap-y-6">
              {[
                { label: "Age", value: "17" },
                { label: "Education", value: "CS class (teaches nothing)" },
                { label: "Languages", value: "C, C++, Python, JS, C#, TS" },
                { label: "Fuel", value: "cigarettes and whiskey" },
                { label: "Status", value: "always building" },
                { label: "Sleep", value: "what's that" },
                { label: "Film", value: "Trainspotting" },
                { label: "Hero", value: "Renton" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                    {item.label}
                  </p>
                  <p className="text-[12px] sm:text-[13px] font-light text-text-secondary">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
