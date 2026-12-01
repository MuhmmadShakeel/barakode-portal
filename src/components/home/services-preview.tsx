"use client";

import { useEffect, useRef, useState } from "react";

const arrows = [
  { width: "w-full", color: "bg-[#d6a455]", delay: "0s" },
  { width: "w-[84%]", color: "bg-[#b98a4d]", delay: "-0.7s" },
  { width: "w-[68%]", color: "bg-[#8d683b]", delay: "-1.4s" },
  { width: "w-[52%]", color: "bg-[#d6a455]/70", delay: "-2.1s" },
  { width: "w-[36%]", color: "bg-[#f0d19c]", delay: "-2.8s" },
];

export default function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} aria-labelledby="progress-heading" className="relative overflow-hidden bg-[#111111] px-6 py-20 text-[#f8f7f3] sm:py-28 lg:px-8 lg:py-32">
      <style>{`
        @keyframes portal-arrow-move {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-22px); }
        }
        @media (prefers-reduced-motion: no-preference) {
          .portal-arrow { animation: portal-arrow-move 4s ease-in-out infinite; }
        }
      `}</style>
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#d6a455]/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className={`max-w-xl transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <h2 id="progress-heading" className="mt-5 text-4xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Every step brings you <span className="text-[#d6a455]">closer to your goals.</span>
          </h2>
          <p className="mt-7 max-w-lg text-base leading-8 text-[#f8f7f3]/70 sm:text-lg">
            Make your work and learning more purposeful with a clear view of what comes next. Keep track of your progress, stay focused on your priorities, and build momentum one step at a time.
          </p>
        </div>

        <div aria-hidden="true" className={`relative mx-auto flex w-full max-w-[500px] flex-col items-end gap-4 py-8 transition-all duration-700 delay-100 ease-out motion-reduce:transform-none motion-reduce:opacity-100 sm:gap-5 ${visible ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
          {arrows.map((arrow) => (
            <div key={arrow.width} className={`portal-arrow h-10 sm:h-14 ${arrow.width} ${arrow.color}`} style={{ clipPath: "polygon(8% 0, 100% 0, 92% 50%, 100% 100%, 8% 100%, 0 50%)", animationDelay: arrow.delay }} />
          ))}
        </div>
      </div>
    </section>
  );
}

