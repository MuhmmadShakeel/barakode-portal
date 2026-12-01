const inputClass = "mt-2 w-full rounded-xl border border-[#ded8cd] bg-white px-4 py-3 text-[#111] outline-none focus:border-[#ad7b3d]";

export default function ContactForm() {
  return (
    <section className="bg-[#f8f7f3] px-6 py-20 text-[#111] lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#95682e]">Contact Barakode</p><h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Let’s start a <span className="text-[#a57437]">conversation.</span></h1><p className="mt-6 max-w-lg text-lg leading-8 text-[#625d55]">Have a question about learning, careers, or the portal? We look forward to hearing from you.</p><p className="mt-6 rounded-xl border border-[#d6a455]/30 bg-[#f3eadc] p-4 text-sm leading-6 text-[#634b2c]">The contact form is not accepting messages yet. Please do not enter personal information until it is available.</p></div>
        <form aria-label="Contact form preview" className="grid gap-5 rounded-2xl border border-[#e9e3d9] bg-white p-6 shadow-[0_12px_35px_rgba(40,30,20,0.05)] sm:p-8">
          <label className="text-sm font-medium">Name<input disabled className={inputClass} /></label>
          <label className="text-sm font-medium">Email<input type="email" disabled className={inputClass} /></label>
          <label className="text-sm font-medium">Subject<input disabled className={inputClass} /></label>
          <label className="text-sm font-medium">Message<textarea disabled rows={5} className={inputClass} /></label>
          <div><button type="button" disabled className="cursor-not-allowed rounded-full bg-[#d6a455]/40 px-7 py-3 text-sm font-semibold text-[#5b4b35]">Messaging coming soon</button></div>
        </form>
      </div>
    </section>
  );
}
