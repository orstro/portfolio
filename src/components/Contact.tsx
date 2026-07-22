"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";

const WEBHOOK_URL = process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL!;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          embeds: [
            {
              title: "New Contact Form Submission",
              color: 0x5e6559,
              fields: [
                { name: "Name", value: name, inline: true },
                { name: "Email", value: email, inline: true },
                { name: "Message", value: message },
              ],
              footer: { text: "nullsec8 portfolio" },
              timestamp: new Date().toISOString(),
            },
          ],
        }),
      });

      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="scroll-mt-16 py-20 sm:py-32 md:py-44 border-t border-border/50">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 sm:gap-16 md:gap-24">
          <FadeIn>
            <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-muted mb-4">
              Contact
            </p>
            <h2 className="text-[1.5rem] sm:text-[clamp(1.5rem,3vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em] mb-4 sm:mb-6">
              Get in Touch
            </h2>
            <p className="text-[13px] sm:text-[14px] font-light leading-[1.85] text-text-secondary max-w-sm mb-8 sm:mb-10">
              open to collaboration, freelance work, or just a conversation
              about systems programming. feel free to reach out.
            </p>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                  GitHub
                </p>
                <a
                  href="https://github.com/nullsec8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] sm:text-[13px] font-light text-text-secondary hover:text-text-primary transition-colors duration-300"
                >
                  github.com/nullsec8
                </a>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                  Email
                </p>
                <p className="text-[12px] sm:text-[13px] font-light text-text-secondary">
                  nullsec8@proton.me
                </p>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                  TryHackMe
                </p>
                <a
                  href="https://tryhackme.com/p/NullSec8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] sm:text-[13px] font-light text-text-secondary hover:text-text-primary transition-colors duration-300"
                >
                  tryhackme.com/p/NullSec8
                </a>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                  Discord
                </p>
                <a
                  href="https://discord.com/users/nullsec8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] sm:text-[13px] font-light text-text-secondary hover:text-text-primary transition-colors duration-300"
                >
                  nullsec8
                </a>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-1">
                  Status
                </p>
                <p className="text-[12px] sm:text-[13px] font-light text-text-secondary">
                  available for opportunities
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              <div>
                <label className="block text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-2 sm:mb-3">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-transparent border-b border-border focus:border-text-muted text-[13px] sm:text-[14px] font-light text-text-primary py-3 outline-none transition-colors duration-300 placeholder:text-text-muted/50"
                  placeholder="your name"
                />
              </div>

              <div>
                <label className="block text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-2 sm:mb-3">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-transparent border-b border-border focus:border-text-muted text-[13px] sm:text-[14px] font-light text-text-primary py-3 outline-none transition-colors duration-300 placeholder:text-text-muted/50"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-2 sm:mb-3">
                  What do you need?
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-transparent border-b border-border focus:border-text-muted text-[13px] sm:text-[14px] font-light text-text-primary py-3 outline-none transition-colors duration-300 resize-none placeholder:text-text-muted/50"
                  placeholder="describe your project or idea"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="px-6 sm:px-8 py-3 border border-border text-[10px] sm:text-[11px] font-normal tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary hover:border-text-secondary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto text-center"
              >
                {status === "idle" && "Send"}
                {status === "sending" && "Sending..."}
                {status === "sent" && "Sent - Thanks"}
                {status === "error" && "Error - Try Again"}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
