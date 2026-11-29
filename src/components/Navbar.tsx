"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Music", href: "#music" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      if (window.scrollY > 100) setMobileOpen(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 72;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-sm border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10 h-14 sm:h-16 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="text-[12px] sm:text-[13px] font-normal tracking-[0.2em] uppercase text-text-primary hover:text-text-secondary transition-colors duration-300"
        >
          nullsec8
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[11px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://github.com/nullsec8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300"
          >
            GitHub
          </a>
          <a
            href="https://tryhackme.com/p/NullSec8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300"
          >
            TryHackMe
          </a>
          <a
            href="https://discord.com/users/nullsec8"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300"
          >
            Discord
          </a>
        </div>

        {/* Mobile hamburger - bigger touch target */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-[5px] p-3 -mr-3"
          aria-label="Toggle menu"
        >
          <span
            className={`w-5 h-[1px] bg-text-secondary transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-[6px]" : ""
            }`}
          />
          <span
            className={`w-5 h-[1px] bg-text-secondary transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-5 h-[1px] bg-text-secondary transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-[6px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-bg/95 backdrop-blur-sm border-b border-border/50 overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-5 sm:py-6 flex flex-col gap-4 sm:gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[12px] sm:text-[13px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300 min-h-[44px] flex items-center"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://github.com/nullsec8"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="text-[12px] sm:text-[13px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300 min-h-[44px] flex items-center"
              >
                GitHub
              </a>
              <a
                href="https://tryhackme.com/p/NullSec8"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="text-[12px] sm:text-[13px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300 min-h-[44px] flex items-center"
              >
                TryHackMe
              </a>
              <a
                href="https://discord.com/users/nullsec8"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="text-[12px] sm:text-[13px] font-normal tracking-[0.15em] uppercase text-text-secondary hover:text-text-primary transition-colors duration-300 min-h-[44px] flex items-center"
              >
                Discord
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
