"use client";

import Link from "next/link";
import { useState } from "react";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/services", label: "Services" }, { href: "/contact", label: "Contact" }];
const dashboards = [{ href: "/dashboards/admin", label: "Admin" }, { href: "/dashboards/student", label: "Student" }, { href: "/dashboards/teacher", label: "Teacher" }, { href: "/dashboards/intern", label: "Intern" }, { href: "/dashboards/employee", label: "Employee" }];
const applyLinks = [{ href: "/jobs", label: "Jobs" }, { href: "/internships", label: "Internships" }, { href: "/courses", label: "Courses" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  function closeMenus() { setOpen(false); setApplyOpen(false); setDashboardOpen(false); }
  return (
    <header className="relative z-50 border-b border-[#d6a455]/20 bg-[#0b0b0b]">
      <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-8">
          <Link href="/" onClick={closeMenus} className="text-lg font-bold tracking-[0.16em] text-[#d6a455]">BARAKODE <span className="text-xs font-normal tracking-[0.12em] text-[#f8f7f3]">TECHNOLOGIES</span></Link>
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => <Link key={link.href} href={link.href} className="text-sm font-medium text-[#f8f7f3]/80 transition-colors hover:text-[#d6a455]">{link.label}</Link>)}
            <div className="relative" onKeyDown={(event) => { if (event.key === "Escape") setDashboardOpen(false); }}>
              <button type="button" aria-expanded={dashboardOpen} aria-controls="dashboard-menu" onClick={() => setDashboardOpen(!dashboardOpen)} className="text-sm font-medium text-[#f8f7f3]/80 hover:text-[#d6a455]">Dashboards <span aria-hidden="true">⌄</span></button>
              {dashboardOpen && <div id="dashboard-menu" className="absolute right-0 top-full mt-3 w-48 rounded-xl border border-[#d6a455]/20 bg-[#191714] p-2 shadow-xl"><p className="px-4 py-2 text-xs text-white/40">UI previews</p>{dashboards.map((link) => <Link key={link.href} href={link.href} onClick={closeMenus} className="block rounded-lg px-4 py-3 text-sm text-[#f8f7f3]/80 hover:bg-[#d6a455]/10 hover:text-[#d6a455]">{link.label}</Link>)}</div>}
            </div>
            <div className="relative" onKeyDown={(event) => { if (event.key === "Escape") setApplyOpen(false); }}>
              <button type="button" aria-expanded={applyOpen} aria-controls="apply-menu" onClick={() => setApplyOpen(!applyOpen)} className="flex items-center gap-2 rounded-full border border-[#d6a455]/50 px-5 py-2 text-sm font-semibold text-[#d6a455] hover:bg-[#d6a455]/10">Apply <span aria-hidden="true">⌄</span></button>
              {applyOpen && <div id="apply-menu" className="absolute right-0 top-full mt-3 w-48 rounded-xl border border-[#d6a455]/20 bg-[#191714] p-2 shadow-xl">{applyLinks.map((link) => <Link key={link.href} href={link.href} onClick={closeMenus} className="block rounded-lg px-4 py-3 text-sm text-[#f8f7f3]/80 hover:bg-[#d6a455]/10 hover:text-[#d6a455]">{link.label}</Link>)}</div>}
            </div>
          </div>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} className="rounded border border-[#d6a455]/40 px-3 py-2 text-sm text-[#d6a455] md:hidden">{open ? "Close" : "Menu"}</button>
        </div>
        {open && <div id="mobile-navigation" className="flex flex-col gap-1 border-t border-[#d6a455]/20 py-4 md:hidden">{links.map((link) => <Link key={link.href} href={link.href} onClick={closeMenus} className="rounded px-2 py-3 text-sm text-[#f8f7f3]/80 hover:text-[#d6a455]">{link.label}</Link>)}<button onClick={() => setDashboardOpen(!dashboardOpen)} aria-expanded={dashboardOpen} aria-controls="mobile-dashboard-menu" className="px-2 py-3 text-left text-sm font-semibold text-[#d6a455]">Dashboards {dashboardOpen ? "−" : "+"}</button>{dashboardOpen && <div id="mobile-dashboard-menu" className="border-l border-[#d6a455]/30 pl-4">{dashboards.map((link) => <Link key={link.href} href={link.href} onClick={closeMenus} className="block px-2 py-2 text-sm text-[#f8f7f3]/80">{link.label}</Link>)}</div>}<button onClick={() => setApplyOpen(!applyOpen)} aria-expanded={applyOpen} aria-controls="mobile-apply-menu" className="px-2 py-3 text-left text-sm font-semibold text-[#d6a455]">Apply {applyOpen ? "−" : "+"}</button>{applyOpen && <div id="mobile-apply-menu" className="border-l border-[#d6a455]/30 pl-4">{applyLinks.map((link) => <Link key={link.href} href={link.href} onClick={closeMenus} className="block px-2 py-2 text-sm text-[#f8f7f3]/80">{link.label}</Link>)}</div>}</div>}
      </nav>
    </header>
  );
}

