"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

const projects = [
  {
    title: "mini-os",
    language: "C",
    description:
      "hobby OS kernel. boots, runs basic processes, handles memory. still a work in progress but functional.",
  },
  {
    title: "ShellHub",
    language: "HTML",
    description:
      "web-based reverse shell manager. interface for managing multiple reverse shell sessions from one dashboard.",
  },
  {
    title: "CatchMeVm",
    language: "JavaScript",
    description:
      "browser-based VM running TinyCore Linux via WebAssembly. compile and debug entirely in the browser.",
  },
  {
    title: "3D-Centripetal-Centrifugal-Force-Simulation",
    language: "C++ / OpenGL",
    description:
      "real-time 3D physics simulation demonstrating centripetal and centrifugal forces with interactive controls.",
  },
  {
    title: "AL-Payload",
    language: "Python",
    description:
      "ethical hacking framework for learning exploit development. built for educational purposes and security research.",
  },
  {
    title: "PrivacyMonitor",
    language: "C#",
    description:
      "WPF desktop application that monitors and blocks browser trackers in real time.",
  },
  {
    title: "SpinForce-Simulator",
    language: "React / Three.js",
    description:
      "browser-based 3D physics simulator built with Three.js. visualizes rotational and centripetal forces.",
  },
  {
    title: "techtregu",
    language: "JavaScript",
    description:
      "full-stack marketplace for buying and selling computer hardware. product listings, user auth, and payments.",
  },
  {
    title: "vcvcvc",
    language: "Python",
    description:
      "peer-to-peer terminal voice chat. real-time audio communication between two users over a network connection.",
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
            a selection of projects i built to learn, explore, or just because
            i wanted to see if i could.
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
