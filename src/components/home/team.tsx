import Image from "next/image";

const team = [
  { name: "Muhammad Safdar Iqbal", role: "CEO", description: "Guiding the vision and direction of Barakode. Focused on building opportunities for growth.", image: "/images/home/team/safdar.webp" },
  { name: "Humayon Abdullah", role: "CTO", description: "Shaping technology and digital innovation. Helping turn ideas into meaningful solutions.", image: "/images/home/team/humayon.webp" },
  { name: "Muhammad Burhan Tariq", role: "Business Manager", description: "Supporting business operations and growth. Helping teams work toward shared goals.", image: "/images/home/team/burhan.webp" },
  { name: "Shahzad Ahmed", role: "Backend and ERP Expert", description: "Building reliable backend and ERP solutions. Bringing structure to complex systems.", image: "/images/home/team/shahzad.png" },
  { name: "Hamza Imtiaz", role: "AI Engineer", description: "Exploring intelligent solutions through AI. Applying technology to practical challenges.", image: "/images/home/team/hamza.png" },
  { name: "Muhammad Shakeel", role: "Full Stack Developer", description: "Creating connected experiences across the stack. Bringing interfaces and systems together.", image: "/images/home/team/shakeel.webp" },
];

export default function Team() {
  return (
    <section aria-labelledby="team-heading" className="overflow-hidden bg-white pt-20 pb-8 text-[#111111] sm:pt-28 sm:pb-10">
      <style>{`
        @keyframes team-marquee { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: no-preference) {
          .team-track { animation: team-marquee 36s linear infinite; }
          .team-carousel:hover .team-track, .team-carousel:focus-within .team-track { animation-play-state: paused; }
        }
        @media (prefers-reduced-motion: reduce) {
          .team-carousel { overflow-x: auto; }
          .team-copy { display: none; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 id="team-heading" className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
          Faces that grow <span className="text-[#a57437]">your future.</span>
        </h2>
        <p className="mt-6 max-w-xl text-base leading-8 text-[#5f5a53] sm:text-lg">
          Meet the people bringing ideas, expertise, and a shared commitment to growth to Barakode.
        </p>
      </div>
      <div className="team-carousel mt-12 overflow-hidden sm:mt-16" tabIndex={0} aria-label="Team members, scroll horizontally to explore">
        <div className="team-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1 ? true : undefined} className={`flex shrink-0 gap-5 pr-5 ${copy === 1 ? "team-copy" : ""}`}>
              {team.map((person) => (
                <article key={person.name} className="group w-[250px] shrink-0 overflow-hidden rounded-2xl border border-[#e7e1d7] bg-[#faf9f6] shadow-[0_12px_30px_rgba(38,29,18,0.06)] sm:w-[290px]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#28251f]">
                    <Image src={person.image} alt={copy === 0 ? person.name : ""} fill sizes="(max-width: 640px) 250px, 290px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 to-transparent" />
                  </div>
                  <div className="min-h-[150px] px-5 py-5">
                    <h3 className="text-lg font-semibold tracking-tight">{person.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[#95682e]">{person.role}</p>
                    <p className="mt-3 text-sm leading-6 text-[#625d55]">{person.description}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



