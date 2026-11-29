"use client";

import { motion } from "framer-motion";
import { basePath } from "@/lib/basePath";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-[100dvh] w-full flex items-end pb-16 sm:pb-20 md:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={`${basePath}/background.webp`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ filter: "brightness(0.8)" }}
        />
        <div className="absolute inset-0 bg-bg/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-secondary mb-3 sm:mb-4">
            CS student / cybersecurity / builder
          </p>
          <h1 className="text-[1.75rem] sm:text-[clamp(2rem,5vw,4rem)] font-light leading-[1.1] tracking-[-0.01em] text-text-primary max-w-2xl">
            Building systems from
            <br />
            the ground up.
          </h1>
          <p className="mt-4 sm:mt-6 text-[13px] sm:text-[14px] font-light leading-relaxed text-text-secondary max-w-md">
            operating systems, game engines, and security tools — built with
            curiosity and a lot of late nights.
          </p>

          <motion.a
            href="#work"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="inline-block mt-8 sm:mt-10 px-6 sm:px-7 py-3 border border-border text-[11px] font-normal tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary hover:border-text-secondary transition-all duration-300"
          >
            See My Work
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-6 sm:h-8 bg-gradient-to-b from-text-secondary/40 to-transparent" />
      </motion.div>
    </section>
  );
}
