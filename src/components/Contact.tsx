import FadeIn from "./FadeIn";

const EMAIL = "nullsec8@proton.me";

export default function Contact() {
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
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-[12px] sm:text-[13px] font-light text-text-secondary hover:text-text-primary transition-colors duration-300"
                >
                  {EMAIL}
                </a>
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
            <div className="h-full border border-border/30 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-[9px] sm:text-[10px] font-normal tracking-[0.2em] uppercase text-text-muted mb-3">
                  Prefer email?
                </p>
                <p className="text-[15px] sm:text-[17px] font-light text-text-primary break-all">
                  {EMAIL}
                </p>
                <p className="mt-4 text-[13px] sm:text-[14px] font-light leading-[1.85] text-text-secondary max-w-md">
                  tell me what you&apos;re working on, what you want to build,
                  or just say hi. I read everything.
                </p>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <a
                  href={`mailto:${EMAIL}?subject=Hello%20from%20your%20portfolio`}
                  className="px-6 py-3 border border-border text-[10px] sm:text-[11px] font-normal tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary hover:border-text-secondary transition-all duration-300 text-center"
                >
                  Send an Email &rarr;
                </a>
                <a
                  href="https://discord.com/users/nullsec8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 border border-border/50 text-[10px] sm:text-[11px] font-normal tracking-[0.2em] uppercase text-text-muted hover:text-text-primary hover:border-text-secondary transition-all duration-300 text-center"
                >
                  Message on Discord
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
