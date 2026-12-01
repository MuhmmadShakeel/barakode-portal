"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const bubbles = [
  {
    position: "left-[8%] top-[5%] h-[47%] w-[47%]",
    surface: "bg-[radial-gradient(circle_at_30%_24%,#f9df9d_0%,#d6a455_35%,#95682e_72%,#4b341d_100%)]",
  },
  {
    position: "right-[8%] top-[32%] h-[42%] w-[42%]",
    surface: "bg-[radial-gradient(circle_at_30%_23%,#6e6759_0%,#2b2823_24%,#111111_59%,#050505_100%)]",
  },
  {
    position: "bottom-[6%] left-[20%] h-[34%] w-[34%]",
    surface: "bg-[radial-gradient(circle_at_30%_24%,#fae4aa_0%,#d6a455_38%,#91652d_76%,#49321a_100%)]",
  },
];

function moveBubble(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const bubble = event.currentTarget;
  const bounds = bubble.getBoundingClientRect();
  const x = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
  const y = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
  bubble.style.transform = `translate(${x * 24}px, ${y * 24}px) rotate(${x * 5}deg) scale(${1.05 + Math.abs(x) * 0.1}, ${1.05 - Math.abs(x) * 0.07})`;
}

function resetBubble(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.transform = "";
}

export default function AboutPreview() {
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
    <section ref={sectionRef} aria-labelledby="portal-introduction" className="relative overflow-hidden bg-[#f8f7f3] px-6 py-20 text-[#111111] sm:py-28 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div aria-hidden="true" className={`relative mx-auto aspect-square w-full max-w-[470px] transition-all duration-700 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <div className="pointer-events-none absolute inset-[14%] rounded-full bg-[#d6a455]/15 blur-3xl" />
          {bubbles.map((bubble, index) => (
            <div
              key={index}
              onPointerMove={moveBubble}
              onPointerLeave={resetBubble}
              onPointerCancel={resetBubble}
              className={`absolute ${bubble.position} rounded-[48%_52%_53%_47%/53%_46%_54%_47%] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none`}
            >
              <div className={`h-full w-full rounded-[48%_52%_53%_47%/53%_46%_54%_47%] border border-white/30 shadow-[inset_-10px_-16px_25px_rgba(0,0,0,0.2),inset_7px_7px_20px_rgba(255,255,255,0.16),0_22px_35px_rgba(50,34,15,0.18)] ${bubble.surface}`}>
                <div className="absolute left-[19%] top-[13%] h-[22%] w-[35%] rotate-[-35deg] rounded-full bg-white/25 blur-md" />
              </div>
            </div>
          ))}
        </div>

        <div className={`max-w-xl transition-all duration-700 delay-100 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <h2 id="portal-introduction" className="mt-5 text-4xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            One place to learn, <span className="text-[#a57437]">work and grow.</span>
          </h2>
          <div aria-hidden="true" className="mt-7 h-1 w-16 rounded-full bg-[#d6a455]" />
          <p className="mt-7 text-base leading-8 text-[#52504c] sm:text-lg">
            Welcome to a space designed to bring your learning and work together.
            Stay connected to your tasks, reports, and daily progress in one place.
            Explore learning opportunities and build practical skills with guidance.
            Keep track of your journey and see how far you have come.
            At Barakode, every step is an opportunity to grow with purpose.
          </p>
        </div>
      </div>
    </section>
  );
}



