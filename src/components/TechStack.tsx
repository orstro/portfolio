"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const stacks = [
  { name: "C", level: 90 },
  { name: "C++", level: 80 },
  { name: "Python", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "TypeScript", level: 70 },
  { name: "C#", level: 60 },
  { name: "HTML/CSS", level: 85 },
  { name: "React", level: 75 },
];

const tools = [
  "Git", "Linux", "OpenGL", "Three.js", "Next.js", "Node.js",
  "WinAPI", "SQLite", "Docker", "Neovim", "Figma", "Blender",
];

export default function TechStack() {
  return (
    <section className="py-20 sm:py-32 md:py-44 border-t border-border/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <FadeIn>
          <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-muted mb-4">
            Tech Stack
          </p>
          <h2 className="text-[1.5rem] sm:text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em] mb-10 sm:mb-16">
            What I Use
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16">
          <FadeIn>
            <div className="space-y-5 sm:space-y-6">
              {stacks.map((stack, i) => (
                <div key={stack.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-[12px] sm:text-[13px] font-light text-text-primary">
                      {stack.name}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-light text-text-muted">
                      {stack.level}%
                    </span>
                  </div>
                  <div className="h-[2px] bg-border/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${stack.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: i * 0.1,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      className="h-full bg-text-muted/60 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div>
              <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.2em] uppercase text-text-muted mb-5 sm:mb-6">
                Tools &amp; Frameworks
              </p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 sm:px-4 py-2 border border-border/50 text-[11px] sm:text-[12px] font-light text-text-secondary hover:text-text-primary hover:border-text-muted transition-all duration-300 cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-10 sm:mt-12 p-5 sm:p-6 border border-border/30">
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-3">
                  How I Learn
                </p>
                <p className="text-[13px] sm:text-[14px] font-light leading-[1.85] text-text-secondary">
                  stack overflow, youtube tutorials at 3am, reading docs i
                  dont understand, breaking things, fixing them, breaking them
                  again. school teaches me the theory. the internet teaches me
                  everything else. id say my learning process is 10% understanding
                  and 90% google.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
