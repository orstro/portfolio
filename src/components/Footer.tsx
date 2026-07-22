"use client";

import FadeIn from "./FadeIn";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 sm:py-16 border-t border-border/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <FadeIn>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-8">
            <div>
              <p className="text-[12px] sm:text-[13px] font-light text-text-primary mb-1">
                nullsec8
              </p>
              <p className="text-[10px] sm:text-[11px] font-light text-text-muted">
                systems &amp; security
              </p>
            </div>

            <div className="flex items-center gap-6 sm:gap-8">
              <a
                href="https://github.com/nullsec8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-[11px] font-normal tracking-[0.15em] uppercase text-text-muted hover:text-text-secondary transition-colors duration-300"
              >
                GitHub
              </a>
              <a
                href="https://tryhackme.com/p/NullSec8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-[11px] font-normal tracking-[0.15em] uppercase text-text-muted hover:text-text-secondary transition-colors duration-300"
              >
                TryHackMe
              </a>
              <a
                href="https://discord.com/users/nullsec8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] sm:text-[11px] font-normal tracking-[0.15em] uppercase text-text-muted hover:text-text-secondary transition-colors duration-300"
              >
                Discord
              </a>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <p className="text-[9px] sm:text-[10px] font-light text-text-muted">
              &copy; {year} nullsec8. all rights reserved.
            </p>
            <p className="text-[9px] sm:text-[10px] font-light text-text-muted">
              built with Next.js
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
