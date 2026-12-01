import OpportunityPage from "@/components/apply/opportunity-page";
export default function CoursesPage() {
  return <OpportunityPage kind="course" eyebrow="Learn with Barakode" title="Learn the skills to move forward." description="Build confidence through guided learning and practical skills for your next chapter in technology." image="/images/apply/courses.png" heading="Explore learning paths" intro="Discover subjects that can help you take your next step." action="Enroll" listings={[{title:"Web Development",description:"Explore the foundations of building modern websites and applications."},{title:"Artificial Intelligence",description:"Get introduced to core AI concepts and their practical applications."},{title:"Backend Development",description:"Learn about the systems and logic that support digital products."}]} />;
}

