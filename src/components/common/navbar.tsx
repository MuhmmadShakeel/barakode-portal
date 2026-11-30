"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[#d6a455]/20 bg-[#0b0b0b]">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-8">
          <Link href="/" onClick={() => setOpen(false)} className="text-lg font-bold tracking-[0.16em] text-[#d6a455]">
            BARAKODE <span className="text-xs font-normal tracking-[0.12em] text-[#f8f7f3]">TECHNOLOGIES</span>
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => <Link key={link.href} href={link.href} className="text-sm font-medium text-[#f8f7f3]/80 transition-colors hover:text-[#d6a455]">{link.label}</Link>)}
          </div>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} className="rounded border border-[#d6a455]/40 px-3 py-2 text-sm text-[#d6a455] md:hidden">
            {open ? "Close" : "Menu"}
          </button>
        </div>
        {open && <div id="mobile-navigation" className="flex flex-col gap-1 border-t border-[#d6a455]/20 py-4 md:hidden">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded px-2 py-3 text-sm text-[#f8f7f3]/80 hover:text-[#d6a455]">{link.label}</Link>)}
        </div>}
      </nav>
    </header>
  );
}
