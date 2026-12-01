type Props = { kind: "job" | "internship" | "course" };
const inputClass = "mt-2 w-full rounded-xl border border-[#ded8cd] bg-white px-4 py-3 text-[#111] outline-none focus:border-[#ad7b3d]";

export default function ApplicationForm({ kind }: Props) {
  const isCourse = kind === "course";
  return (
    <section className="bg-white px-6 py-20 text-[#111] lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{isCourse ? "Enrollment request" : "Application form"}</h2><p className="mt-5 max-w-md leading-7 text-[#625d55]">{isCourse ? "Tell us about your learning interests when enrollment opens." : "Share your background and interests when applications open."}</p><p className="mt-5 text-sm leading-6 text-[#815c2c]">Online submission is not available yet. Please do not enter personal information until applications open.</p></div>
        <form className="grid gap-5 rounded-2xl border border-[#e9e3d9] bg-[#f8f7f3] p-6 sm:grid-cols-2 sm:p-8" aria-label={isCourse ? "Enrollment form preview" : "Application form preview"}>
          <label className="text-sm font-medium">Full name<input disabled className={inputClass} /></label>
          <label className="text-sm font-medium">Email<input type="email" disabled className={inputClass} /></label>
          <label className="text-sm font-medium">Phone<input type="tel" disabled className={inputClass} /></label>
          <label className="text-sm font-medium">{isCourse ? "Course of interest" : "Area of interest"}<input disabled className={inputClass} /></label>
          <label className="text-sm font-medium sm:col-span-2">{isCourse ? "Your learning goals" : "Tell us about your experience"}<textarea disabled rows={4} className={inputClass} /></label>
          {!isCourse && <label className="text-sm font-medium sm:col-span-2">CV<input type="file" disabled className={inputClass} /></label>}
          <div className="sm:col-span-2"><button type="button" disabled className="cursor-not-allowed rounded-full bg-[#d6a455]/40 px-6 py-3 text-sm font-semibold text-[#5b4b35]">Submission coming soon</button></div>
        </form>
      </div>
    </section>
  );
}
