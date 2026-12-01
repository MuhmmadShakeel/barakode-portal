"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { getSections, roleInfo, type Role, type Section } from "@/lib/dashboard/data";

const icons = ["◫", "◉", "▤", "◷", "◇", "▦", "✧", "▱", "⌁", "◈", "▧", "☷", "⚙"];

function Sidebar({ role, close }: { role: Role; close?: () => void }) {
  const path = usePathname();
  const base = `/dashboards/${role}`;
  const sections = getSections(role);
  return (
    <div className="flex h-full flex-col bg-[#151513] text-[#f8f7f3]">
      <div className="border-b border-white/10 px-6 py-6"><Link href="/" className="text-lg font-bold tracking-[0.14em] text-[#d6a455]">BARAKODE</Link><p className="mt-1 text-xs text-white/45">{roleInfo[role].subtitle}</p></div>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5"><p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">Workspace</p>
        <nav aria-label={`${roleInfo[role].label} dashboard navigation`} className="space-y-1">
          <Link href={base} onClick={close} aria-current={path === base ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${path === base ? "bg-[#d6a455] font-semibold text-[#17140f]" : "text-white/65 hover:bg-white/5 hover:text-white"}`}><span className="w-5 text-center text-base">◧</span> Overview</Link>
          {sections.map((item,i) => { const href = `${base}/${item.slug}`; const active = path === href; return <Link key={href} href={href} onClick={close} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active ? "bg-[#d6a455] font-semibold text-[#17140f]" : "text-white/65 hover:bg-white/5 hover:text-white"}`}><span className="w-5 shrink-0 text-center text-base">{icons[i % icons.length]}</span><span>{item.title}</span></Link>; })}
        </nav>
      </div>
      <div className="border-t border-white/10 p-4"><Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-white/55 hover:text-white"><span>←</span> Back to website</Link></div>
    </div>
  );
}

function Overview({ role, sections }: { role: Role; sections: Section[] }) {
  const roleSections = roleInfo[role].sections;
  const cards = [{label:"Workspace areas",value:String(roleSections.length).padStart(2,"0"),note:"Role-specific pages",icon:"◫"},{label:"Sample tasks",value:"03",note:"Illustrative records",icon:"◇"},{label:"Sample reports",value:"02",note:"Illustrative records",icon:"▤"},{label:"Notifications",value:"02",note:"Illustrative updates",icon:"◉"}];
  return <>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(card => <div key={card.label} className="rounded-2xl border border-[#ebe6dd] bg-white p-5 shadow-[0_8px_25px_rgba(32,27,19,0.035)]"><div className="flex items-start justify-between"><span className="text-sm text-[#79746c]">{card.label}</span><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f6efe3] text-lg text-[#9a7139]">{card.icon}</span></div><p className="mt-4 text-3xl font-semibold tracking-tight text-[#24221f]">{card.value}</p><p className="mt-1 text-xs text-[#9a9489]">{card.note}</p></div>)}</div>
    <div className="mt-7 grid gap-6 xl:grid-cols-[1.45fr_1fr]"><div className="rounded-2xl border border-[#ebe6dd] bg-white p-6"><div className="flex items-center justify-between gap-4"><div><h2 className="text-lg font-semibold text-[#24221f]">Explore your workspace</h2><p className="mt-1 text-sm text-[#8a857c]">Areas available in this role preview</p></div><span className="rounded-full bg-[#f6efe3] px-3 py-1 text-xs font-medium text-[#95682e]">Sample UI</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2">{sections.slice(0,6).map((s,i) => <Link key={s.slug} href={`/dashboards/${role}/${s.slug}`} className="group flex items-center gap-3 rounded-xl border border-[#f0ece5] p-4 hover:border-[#d6a455]/60 hover:bg-[#fcfaf6]"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f6efe3] text-[#a67941]">{icons[i%icons.length]}</span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-[#34312c]">{s.title}</span><span className="mt-0.5 block truncate text-xs text-[#969087]">{s.description}</span></span><span className="text-[#b5a28a] group-hover:translate-x-1">↗</span></Link>)}</div>{sections.length === 0 && <p className="py-6 text-sm text-[#8a857c]">No workspace areas match your search.</p>}</div>
      <div className="rounded-2xl border border-[#ebe6dd] bg-white p-6"><h2 className="text-lg font-semibold text-[#24221f]">Recent activity</h2><p className="mt-1 text-sm text-[#8a857c]">A glimpse of your sample activity</p><div className="mt-6 space-y-6">{[{title:"A task needs your attention",detail:"Review the sample task and next steps",date:"Today"},{title:"Your report was reviewed",detail:"View feedback in daily reports",date:"Yesterday"},{title:"Welcome to your workspace",detail:"Explore your role-specific tools",date:"This week"}].map((item,i)=><div key={item.title} className="flex gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f7f1e7] text-[#a67941]">{["◇","▤","✦"][i]}</span><div className="flex-1"><p className="text-sm font-semibold text-[#36332e]">{item.title}</p><p className="mt-1 text-xs leading-5 text-[#938d84]">{item.detail}</p></div><span className="text-xs text-[#aaa49a]">{item.date}</span></div>)}</div><div className="mt-7 rounded-xl bg-[#f8f5ef] p-4"><p className="text-sm font-semibold text-[#514537]">A little progress, every day.</p><p className="mt-1 text-xs leading-5 text-[#8b8174]">Your dashboard brings the details you need into one place.</p></div></div></div>
  </>;
}

function Records({ section, query, status }: {section: Section; query:string; status:string}) {
  const rows = section.rows.filter(row => (status === "All" || row.status === status) && `${row.name} ${row.detail} ${row.status} ${row.date}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="rounded-2xl border border-[#ebe6dd] bg-white shadow-[0_8px_25px_rgba(32,27,19,0.035)]"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ece6] px-5 py-5 sm:px-6"><div><h2 className="font-semibold text-[#2a2824]">{section.title}</h2><p className="mt-1 text-xs text-[#938d84]">{rows.length} sample {rows.length === 1 ? "record" : "records"}</p></div><span className="rounded-full bg-[#f6f1e9] px-3 py-1 text-xs text-[#997043]">Preview data</span></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead className="bg-[#faf9f6] text-xs font-medium uppercase tracking-wider text-[#9a948b]"><tr><th className="px-6 py-3 font-medium">Record</th><th className="px-6 py-3 font-medium">Status</th><th className="px-6 py-3 font-medium">Date</th></tr></thead><tbody className="divide-y divide-[#f2eee8]">{rows.map((row,i)=><tr key={`${row.name}-${i}`} className="hover:bg-[#fcfbf9]"><td className="px-6 py-5"><p className="text-sm font-semibold text-[#37342f]">{row.name}</p><p className="mt-1 text-xs text-[#958f86]">{row.detail}</p></td><td className="px-6 py-5"><span className="inline-flex rounded-full bg-[#f6f1e9] px-3 py-1 text-xs font-medium text-[#8b673d]">{row.status}</span></td><td className="px-6 py-5 text-sm text-[#827d74]">{row.date}</td></tr>)}</tbody></table>{rows.length===0 && <p className="px-6 py-12 text-center text-sm text-[#8a857c]">No sample records match your search and filter.</p>}</div></div>;
}

export default function Dashboard({ role, section }: { role: Role; section?: Section }) {
  const [query,setQuery] = useState("");
  const [status,setStatus] = useState("All");
  const [menuOpen,setMenuOpen] = useState(false);
  const sections = getSections(role);
  const filteredSections = useMemo(()=>sections.filter(s=>`${s.title} ${s.description}`.toLowerCase().includes(query.toLowerCase())),[sections,query]);
  const statuses = Array.from(new Set(section?.rows.map(row=>row.status) ?? ["Role-specific", "Common"]));
  const filteredOverview = status === "Role-specific" ? filteredSections.filter(s=>roleInfo[role].sections.some(r=>r.slug===s.slug)) : status === "Common" ? filteredSections.filter(s=>!roleInfo[role].sections.some(r=>r.slug===s.slug)) : filteredSections;
  return <div className="min-h-screen bg-[#f7f6f2] text-[#24221f] lg:flex">
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block"><Sidebar role={role}/></aside>
    {menuOpen && <div className="fixed inset-0 z-50 lg:hidden"><button aria-label="Close sidebar" onClick={()=>setMenuOpen(false)} className="absolute inset-0 bg-black/50"/><aside className="relative h-full w-72 max-w-[85vw]"><Sidebar role={role} close={()=>setMenuOpen(false)}/></aside></div>}
    <div className="min-w-0 flex-1"><header className="flex min-h-20 items-center justify-between gap-4 border-b border-[#ebe7df] bg-white px-5 sm:px-8"><div className="flex items-center gap-3"><button type="button" aria-label="Open sidebar" onClick={()=>setMenuOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ece7df] text-xl lg:hidden">☰</button><div><p className="text-xs text-[#a09a90]">Barakode / {roleInfo[role].label}</p><p className="mt-1 text-sm font-semibold text-[#35322d]">{section?.title ?? "Overview"}</p></div></div><div className="flex items-center gap-3"><span className="hidden rounded-full bg-[#f8f0e2] px-3 py-1.5 text-xs font-semibold text-[#967044] sm:block">UI preview</span><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8d4b3] text-sm font-bold text-[#684b2b]">{roleInfo[role].label[0]}</div><div className="hidden sm:block"><p className="text-sm font-semibold">{roleInfo[role].label} user</p><p className="text-xs text-[#a09a90]">Sample account</p></div></div></header>
      <main className="mx-auto max-w-[1600px] px-5 py-8 sm:px-8 lg:py-10"><div className="mb-7 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a77b45]">{section ? roleInfo[role].subtitle : "Your workspace"}</p><h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{section?.title ?? `Welcome to your ${roleInfo[role].label.toLowerCase()} dashboard`}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-[#888279]">{section?.description ?? "A clear view of your work, learning and next steps, all in one place."}</p></div>{section && <div className="flex flex-wrap gap-2">{section.actions.map(action=><button key={action} disabled title="Available when the backend is connected" className="cursor-not-allowed rounded-xl border border-[#e7e0d6] bg-white px-4 py-2.5 text-xs font-semibold text-[#a0998e]">{action}</button>)}</div>}</div>
        <div className="mb-6 rounded-xl border border-[#eddfc7] bg-[#fbf6ed] px-4 py-3 text-xs leading-5 text-[#8a693e]">Design preview · All names, records and metrics are illustrative. Actions are not connected.</div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row"><label className="flex min-h-11 flex-1 items-center gap-3 rounded-xl border border-[#e9e5dd] bg-white px-4 text-[#aaa398]"><span aria-hidden="true">⌕</span><span className="sr-only">Search {section ? "records" : "workspace"}</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={section ? `Search ${section.title.toLowerCase()}...` : "Search workspace areas..."} className="w-full bg-transparent text-sm text-[#35322d] outline-none placeholder:text-[#b7b0a5]"/></label><label className="sr-only" htmlFor="dashboard-filter">Filter</label><select id="dashboard-filter" value={status} onChange={e=>setStatus(e.target.value)} className="min-h-11 rounded-xl border border-[#e9e5dd] bg-white px-4 text-sm text-[#706b63] outline-none"><option value="All">All {section ? "statuses" : "areas"}</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></div>
        {section ? <Records section={section} query={query} status={status}/> : <Overview role={role} sections={filteredOverview}/>}
      </main>
    </div>
  </div>;
}
