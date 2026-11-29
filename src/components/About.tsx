"use client";

import FadeIn from "./FadeIn";
import { basePath } from "@/lib/basePath";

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
              CS student / cybersecurity / builder
            </p>

            <div className="mt-6 sm:mt-8 flex flex-row items-center sm:items-start gap-2 sm:gap-4">
              <img
                src={`${basePath}/smoke.gif`}
                alt=""
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 object-contain"
              />
              <img
                src={`${basePath}/vodka.gif`}
                alt=""
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 object-contain"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-4 sm:space-y-6 text-[14px] sm:text-[15px] font-light leading-[1.85] text-text-secondary">
              <p>
                i&apos;m a 17-year-old CS student from Kosovo with a focus on
                systems programming and cybersecurity. while class covers
                the basics, most of my learning happens outside — building
                real projects and working through challenges on my own.
              </p>
              <p>
                i&apos;m the creator of mini-os, a hobby kernel written in C that
                boots, manages memory, and runs basic processes. understanding
                how operating systems work at the hardware level is what drove
                me to build it.
              </p>
              <p>
                cybersecurity is where i spend most of my time now. i&apos;m ranked
                #1 in Kosovo on TryHackMe, where i practice daily across
                topics like network exploitation, privilege escalation, and
                reverse engineering. i learn by doing, and security gives me
                a new problem to solve every day.
              </p>
              <p>
                beyond that, i&apos;ve built a browser-based Linux VM, a reverse
                shell manager, an ethical hacking framework, a physics
                simulator, a terminal voice chat app, and a full-stack
                hardware marketplace. i&apos;m always working on something.
              </p>
            </div>

            <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-x-6 sm:gap-x-12 gap-y-4 sm:gap-y-6">
              {[
                { label: "Age", value: "17" },
                { label: "Education", value: "CS student" },
                { label: "Languages", value: "C, C++, Python, JS, C#, TS" },
                { label: "Focus", value: "systems & security" },
                { label: "TryHackMe", value: "#1 in Kosovo" },
                { label: "Status", value: "always building" },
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

            <a
              href="https://tryhackme.com/p/NullSec8"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 sm:mt-10 block p-5 sm:p-6 border border-border/30 hover:border-text-muted/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-2">
                    TryHackMe
                  </p>
                  <p className="text-[13px] sm:text-[14px] font-light text-text-primary">
                    Ranked #1 in Kosovo
                  </p>
                  <p className="text-[11px] sm:text-[12px] font-light text-text-secondary mt-1">
                    daily CTF practice, attack &amp; defense, privilege escalation
                  </p>
                </div>
                <span className="text-text-muted text-[18px] font-light">
                  &rarr;
                </span>
              </div>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
