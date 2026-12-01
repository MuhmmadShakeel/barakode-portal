import Image from "next/image";

const questions = [
  {
    question: "What is the Barakode portal?",
    answer: "The Barakode portal brings learning and day-to-day work together in one place, with access tailored to each user’s role.",
  },
  {
    question: "Who is the portal for?",
    answer: "The portal is designed for students, interns, employees, tutors, and administrators, as well as visitors exploring opportunities at Barakode.",
  },
  {
    question: "How can I apply for a course or opportunity?",
    answer: "When applications are available, you can explore published courses and opportunities and submit the relevant request through the portal.",
  },
  {
    question: "When will I be able to access course materials?",
    answer: "Restricted course materials become available after an authorized administrator approves your enrollment and assigns the appropriate access.",
  },
  {
    question: "Can I track my learning and work?",
    answer: "Your dashboard is designed to help you review relevant tasks, reports, and learning progress according to your role and access.",
  },
];

export default function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="bg-white px-6 pt-8 pb-20 text-[#111111] sm:pt-10 sm:pb-28 lg:px-8 lg:pb-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="faq-heading" className="mt-5 text-4xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Questions? <span className="text-[#a57437]">Let’s find answers.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-8 text-[#52504c] sm:text-lg">
            Find answers to some common questions about learning, work, and getting started with the Barakode portal.
          </p>
          <div className="mt-9 border-t border-[#d9d4ca]">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group border-b border-[#d9d4ca]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-base font-semibold leading-6 marker:content-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a57437] [&::-webkit-details-marker]:hidden">
                  {question}
                  <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d6a455]/60 text-xl font-normal text-[#95682e] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-xl pb-5 pr-10 text-sm leading-7 text-[#625d55] sm:text-base">{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[540px]">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2.5rem] border border-[#d6a455]/35 sm:-inset-4" />
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#211b17] shadow-[0_25px_70px_rgba(50,34,15,0.18)]">
            <Image src="/images/home/faq-illustration.png" alt="Golden question mark, speech bubbles and books" fill sizes="(max-width: 1024px) 90vw, 540px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}


