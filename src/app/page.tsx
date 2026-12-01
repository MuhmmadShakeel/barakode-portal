import Hero from "@/components/home/hero";
import AboutPreview from "@/components/home/about-preview";
import ServicesPreview from "@/components/home/services-preview";
import Faq from "@/components/home/faq";
import Team from "@/components/home/team";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <Team />
      <Faq />
    </>
  );
}


