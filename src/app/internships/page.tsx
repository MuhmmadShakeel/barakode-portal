import OpportunityPage from "@/components/apply/opportunity-page";
export default function InternshipsPage() {
  return <OpportunityPage kind="internship" eyebrow="Internships at Barakode" title="Turn curiosity into real experience." description="Take your first steps in technology, learn through practical work, and grow with guidance along the way." image="/images/apply/internships.png" heading="Explore internship paths" intro="Find inspiration for your next step and the skills you want to develop." action="Apply" listings={[{title:"Development Internship",description:"Practice building applications while strengthening your technical foundations."},{title:"AI Internship",description:"Explore the fundamentals of intelligent systems and practical problem-solving."},{title:"Business Internship",description:"Learn how collaboration and everyday operations support a growing team."}]} />;
}

