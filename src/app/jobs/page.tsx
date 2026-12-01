import OpportunityPage from "@/components/apply/opportunity-page";
export default function JobsPage() {
  return <OpportunityPage kind="job" eyebrow="Careers at Barakode" title="Build meaningful work with us." description="Explore a place where ideas, collaboration, and practical expertise come together to create what is next." image="/images/apply/jobs.png" heading="Explore career paths" intro="Discover the kinds of work that help teams and technology grow together." action="Apply" listings={[{title:"Software Development",description:"Create thoughtful digital experiences and build dependable technology."},{title:"Business & Operations",description:"Help people, projects, and processes move forward together."},{title:"Technology & Innovation",description:"Explore ideas and solutions to meaningful technical challenges."}]} />;
}

