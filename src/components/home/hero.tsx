import Image from "next/image";
import Link from "next/link";

const highlights = ["Practical learning", "Guided progress", "Skills for your future"];
const backgroundLines = Array.from({ length: 56 }, (_, index) => index);

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate h-[100svh] overflow-hidden bg-[#0b0b0b]">
      <style>{`
        @keyframes hero-content-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-image-in { from { opacity: 0; transform: translateX(-32px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes hero-line-in { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes hero-line-move { from { transform: translateX(-100%); } to { transform: translateX(100vw); } }
        @keyframes hero-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
        @media (prefers-reduced-motion: no-preference) {
          .hero-content-in { animation: hero-content-in 350ms ease-out both; }
          .hero-image-in { animation: hero-image-in 400ms 50ms ease-out both; }
          .hero-heading-line { animation: hero-line-in 400ms 150ms ease-out both; transform-origin: left; }
          .hero-moving-line { animation: hero-line-move var(--duration) linear var(--delay) infinite; }
          .hero-float { animation: hero-float 5s ease-in-out infinite; }
        }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#d6a455]/10 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[#a97736]/10 blur-[120px]" />
        {backgroundLines.map((line) => (
          <span
            key={line}
            className="hero-moving-line absolute left-0 h-[3px] rounded-full bg-gradient-to-r from-transparent via-[#d6a455]/25 to-transparent"
            style={{
              top: `${(line / backgroundLines.length) * 100}%`,
              width: `${80 + (line % 5) * 38}px`,
              "--duration": `${12 + (line % 8) * 2}s`,
              "--delay": `${-((line * 1.37) % 20)}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative mx-auto flex h-full max-w-7xl items-center gap-2 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
        <div className="hero-content-in relative z-10 w-[58%] min-w-0 sm:w-[57%] lg:w-[55%]">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#d6a455]/25 bg-[#d6a455]/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e9bd79] sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-[#d6a455] motion-safe:animate-pulse" aria-hidden="true" />
            Your journey starts here
          </div>
          <h1 id="hero-heading" className="mt-5 text-[clamp(1.1rem,3.5vw,3.5rem)] font-normal leading-[1.12] tracking-[-0.04em] text-[#f8f7f3] sm:mt-7">
            Learn with purpose.<br />
            <span className="text-[#d6a455]">Grow with confidence.</span>
          </h1>
          <div aria-hidden="true" className="hero-heading-line mt-6 h-1 w-20 rounded-full bg-[#d6a455]" />
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#f8f7f3]/70 sm:mt-6 sm:text-base sm:leading-7 lg:text-lg">
            Build practical skills, learn with guidance, and take the next step toward the future you want. Your journey begins with Barakode.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 sm:mt-8 sm:gap-4">
            <Link href="/contact" className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-[#d6a455] px-4 text-xs sm:min-h-13 sm:gap-5 sm:px-7 sm:text-sm font-bold text-[#111] transition hover:bg-[#edc383] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6a455]">
              Start your journey <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">↗</span>
            </Link>
            <Link href="/about" className="inline-flex min-h-10 items-center rounded-full border border-white/20 px-4 text-xs sm:min-h-13 sm:px-7 sm:text-sm font-semibold text-[#f8f7f3] transition hover:border-[#d6a455] hover:text-[#d6a455] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6a455]">
              Discover Barakode
            </Link>
          </div>
          <ul className="mt-5 hidden flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-sm text-[#f8f7f3]/65 sm:flex lg:mt-10">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2"><span aria-hidden="true" className="text-[#d6a455]">✦</span>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="hero-image-in relative flex h-[min(65svh,720px)] w-[42%] min-w-0 items-end justify-center self-end sm:w-[43%] sm:h-[min(78svh,720px)] lg:w-[45%]">
          <div aria-hidden="true" className="absolute bottom-[8%] left-1/2 aspect-square w-[80%] -translate-x-1/2 rounded-full border border-[#d6a455]/15 bg-[#d6a455]/5 shadow-[0_0_100px_rgba(214,164,85,0.08)]" />
          <Image src="/images/home/businessman-laptop.png" alt="A smiling professional holding an open laptop" fill priority sizes="(max-width: 1024px) 43vw, 550px" className="object-contain object-bottom" />
          <div className="hero-float absolute bottom-[14%] left-0 hidden rounded-2xl sm:block border border-[#d6a455]/25 bg-[#171510]/90 px-4 py-3 shadow-xl backdrop-blur-sm sm:px-5 sm:py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d6a455]">A place to grow</p>
            <p className="mt-1 text-sm font-medium text-[#f8f7f3]">Your next chapter starts here.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

