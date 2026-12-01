import Image from "next/image";
import ApplicationForm from "@/components/apply/application-form";

type Listing = { title: string; description: string };
type Props = { kind: "job" | "internship" | "course"; eyebrow: string; title: string; description: string; image: string; heading: string; intro: string; listings: Listing[]; action: string };

export default function OpportunityPage({ kind, eyebrow, title, description, image, heading, intro, listings, action }: Props) {
  return (
    <>
      <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#111] sm:min-h-[560px]">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b] via-[#0b0b0b]/85 to-[#0b0b0b]/35" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e5b66e]">{eyebrow}</p>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">{description}</p>
          <a href="#opportunities" className="mt-8 inline-flex rounded-full bg-[#d6a455] px-7 py-3.5 text-sm font-bold text-[#111] hover:bg-[#edc383]">Explore opportunities <span aria-hidden="true" className="ml-3">↓</span></a>
        </div>
      </section>
      <section id="opportunities" className="bg-[#f8f7f3] px-6 py-20 text-[#111] sm:py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{heading}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#625d55]">{intro}</p>
          <p className="mt-4 rounded-xl border border-[#d6a455]/30 bg-[#f3eadc] px-5 py-4 text-sm leading-6 text-[#634b2c]">These areas are illustrative. Published opportunities and online applications are not available yet.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {listings.map((item, index) => <article key={item.title} className="overflow-hidden rounded-2xl border border-[#e9e3d9] bg-white shadow-[0_12px_35px_rgba(40,30,20,0.05)]">
              <div className="relative h-44 overflow-hidden bg-[#201b17]"><Image src={image} alt="" fill sizes="(max-width: 768px) 90vw, 33vw" className={`object-cover ${index === 1 ? "object-center" : "object-right"}`} /></div>
              <div className="p-6"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#95682e]">Explore</p><h3 className="mt-3 text-xl font-semibold">{item.title}</h3><p className="mt-3 min-h-[72px] text-sm leading-6 text-[#625d55]">{item.description}</p><button disabled className="mt-6 cursor-not-allowed rounded-full border border-[#d6a455]/40 px-5 py-2.5 text-sm font-semibold text-[#786b59]">{action} · Coming soon</button></div>
            </article>)}
          </div>
        </div>
      </section>
      <ApplicationForm kind={kind} />
    </>
  );
}

