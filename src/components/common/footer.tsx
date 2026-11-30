import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#d6a455]/20 bg-[#0b0b0b]">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <Link href="/" className="text-base font-bold tracking-[0.16em] text-[#d6a455]">BARAKODE</Link>
          <p className="mt-2 text-sm text-[#f8f7f3]/55">Barakode Technologies</p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-sm text-[#f8f7f3]/70 transition-colors hover:text-[#d6a455]">{link.label}</Link>)}
        </nav>
      </div>
      <div className="border-t border-[#d6a455]/10 px-6 py-5 text-center text-xs text-[#f8f7f3]/45">
        &copy; {new Date().getFullYear()} Barakode Technologies. All rights reserved.
      </div>
    </footer>
  );
}
