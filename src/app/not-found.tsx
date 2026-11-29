import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] bg-bg flex items-center justify-center px-5">
      <div className="text-center">
        <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.25em] uppercase text-text-muted mb-4">
          Error 404
        </p>
        <h1 className="text-[1.75rem] sm:text-[clamp(2rem,5vw,4rem)] font-light leading-[1.1] text-text-primary mb-4 sm:mb-6">
          Page not found.
        </h1>
        <p className="text-[13px] sm:text-[14px] font-light text-text-secondary mb-8 sm:mb-10 max-w-md mx-auto">
          the page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block px-6 sm:px-7 py-3 border border-border text-[10px] sm:text-[11px] font-normal tracking-[0.2em] uppercase text-text-secondary hover:text-text-primary hover:border-text-secondary transition-all duration-300"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
