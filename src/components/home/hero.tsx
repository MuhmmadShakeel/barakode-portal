import Image from "next/image";

const highlights = ["Practical learning", "Guided progress", "Skills for your future"];
const backgroundLines = Array.from({ length: 56 }, (_, index) => index);

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate h-[100svh] overflow-hidden bg-[#0b0b0b]">
      <style>{`
        @keyframes hero-content-in { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hero-image-in { from { opacity: 0; transform: translateX(-32px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes hero-line-move { from { transform: translateX(-100%); } to { transform: translateX(100vw); } }
        @media (prefers-reduced-motion: no-preference) {
          .hero-content-in { animation: hero-content-in 350ms ease-out both; }
          .hero-image-in { animation: hero-image-in 400ms 50ms ease-out both; }
          .hero-moving-line { animation: hero-line-move var(--duration) linear var(--delay) infinite; }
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

      <div className="relative mx-auto flex h-full max-w-7xl items-start gap-2 px-4 pt-10 sm:gap-6 sm:px-6 sm:pt-14 lg:gap-8 lg:px-8 lg:pt-16">
        <div className="hero-content-in relative z-10 w-[58%] min-w-0 sm:w-[57%] lg:w-[55%]">
          <h1 id="hero-heading" className="text-[clamp(1.1rem,3.5vw,3.5rem)] font-normal leading-[1.12] tracking-[-0.04em] text-[#f8f7f3]">
            Learn with purpose.<br />
            <span className="text-[#d6a455]">Grow with confidence.</span>
          </h1>
          <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#f8f7f3]/70 sm:mt-6 sm:text-base sm:leading-7 lg:text-lg">
            Build practical skills, learn with guidance, and take the next step toward the future you want. Your journey begins with Barakode. Explore opportunities to put your knowledge into practice and grow at your own pace. Every step forward brings you closer to your goals.
          </p>
          <ul className="mt-5 hidden flex-wrap gap-x-6 gap-y-3 pt-5 text-sm text-[#f8f7f3]/65 sm:flex lg:mt-10">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2"><span aria-hidden="true" className="text-[#d6a455]">✦</span>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="hero-image-in relative flex h-[min(calc(100svh-2.5rem),720px)] w-[42%] min-w-0 items-start justify-center self-start sm:w-[43%] sm:h-[min(calc(100svh-3.5rem),720px)] lg:w-[45%]">
          <div aria-hidden="true" className="absolute bottom-[8%] left-1/2 aspect-square w-[80%] -translate-x-1/2 rounded-full border border-[#d6a455]/15 bg-[#d6a455]/5 shadow-[0_0_100px_rgba(214,164,85,0.08)]" />
          <Image src="/images/home/businessman-laptop.png" alt="A smiling professional holding an open laptop" fill priority sizes="(max-width: 1024px) 43vw, 550px" className="object-contain object-top" />
        </div>
      </div>
    </section>
  );
}






