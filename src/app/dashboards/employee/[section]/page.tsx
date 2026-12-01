import { notFound } from "next/navigation";
import Dashboard from "@/components/dashboard/dashboard";
import { getSections } from "@/lib/dashboard/data";

const role = "employee" as const;
export function generateStaticParams() { return getSections(role).map(({ slug }) => ({ section: slug })); }
export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const selected = getSections(role).find((item) => item.slug === section);
  if (!selected) notFound();
  return <Dashboard role={role} section={selected} />;
}
