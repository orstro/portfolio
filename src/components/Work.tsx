"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const projects = [
  {
    title: "mini-os",
    language: "C",
    description:
      "an OS i made. it boots. it runs stuff. i dont really know what im doing with it yet but it exists and it works sometimes.",
  },
  {
    title: "ShellHub",
    language: "HTML",
    description:
      "reverse shell manager. web based. you open it and manage shells. somehow 5 people starred it on github which is 5 more than i expected.",
  },
  {
    title: "CatchMeVm",
    language: "JavaScript",
    description:
      "browser VM that runs TinyCore Linux in a tab. code, compile, debug. all in your browser. i dont fully understand how it works either.",
  },
  {
    title: "3D-Centripetal-Centrifugal-Force-Simulation",
    language: "C++ / OpenGL",
    description:
      "physics sim with 3D visuals. made it because my physics teacher showed a powerpoint and i thought i could do better.",
  },
  {
    title: "AL-Payload",
    language: "Python",
    description:
      "ethical hacking tool. i made it to learn how exploits work. not for doing anything illegal. probably.",
  },
  {
    title: "PrivacyMonitor",
    language: "C#",
    description:
      "browser that blocks trackers. WPF app. its not pretty but it works and thats what matters.",
  },
  {
    title: "SpinForce-Simulator",
    language: "React / Three.js",
    description:
      "another physics sim but this one is in the browser with three.js. i like making things spin apparently.",
  },
  {
    title: "techtregu",
    language: "JavaScript",
    description:
      "marketplace for selling computer stuff. full stack. i built the whole thing. nobody uses it but its there.",
  },
  {
    title: "vcvcvc",
    language: "Python",
    description:
      "terminal voice chat between two people. it works over the internet. i dont know why i made this but here we are.",
  },
];

export default function Work() {
  return (
    <section id="work" className="scroll-mt-16 py-20 sm:py-32 md:py-44 border-t border-border/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <FadeIn>
          <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-muted mb-4">
            What I Do
          </p>
          <h2 className="text-[1.5rem] sm:text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em] mb-4 sm:mb-6">
            Stuff I&apos;ve Built
          </h2>
          <p className="text-[13px] sm:text-[14px] font-light leading-[1.85] text-text-secondary max-w-lg mb-10 sm:mb-16">
            no portfolio fluff. just stuff i made because i wanted to or
            because someone said i couldnt.
          </p>
        </FadeIn>

        <div className="space-y-0">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ duration: 0.3 }}
                className="group py-5 sm:py-7 border-b border-border/40 cursor-default"
              >
                {/* Mobile: stacked */}
                <div className="md:hidden">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[16px] sm:text-[18px] font-light text-text-primary group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                    <a
                      href={`https://github.com/nullsec8/${project.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-muted group-hover:text-text-secondary transition-colors duration-300 text-[16px] sm:text-[18px] font-light flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    >
                      &rarr;
                    </a>
                  </div>
                  <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.15em] uppercase text-text-muted mt-1 mb-2">
                    {project.language}
                  </p>
                  <p className="text-[12px] sm:text-[13px] font-light leading-relaxed text-text-secondary">
                    {project.description}
                  </p>
                </div>

                {/* Desktop: row */}
                <div className="hidden md:grid grid-cols-[1fr_140px_auto] gap-10 items-start">
                  <div>
                    <h3 className="text-[18px] font-light text-text-primary group-hover:text-white transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-[13px] font-light leading-relaxed text-text-secondary max-w-md mt-1">
                      {project.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-normal tracking-[0.15em] uppercase text-text-muted text-right pt-[3px]">
                    {project.language}
                  </span>
                  <a
                    href={`https://github.com/nullsec8/${project.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted group-hover:text-text-secondary transition-colors duration-300 text-[18px] font-light"
                  >
                    &rarr;
                  </a>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
