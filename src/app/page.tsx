import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ServiceModalities } from "@/components/ServiceModalities";
import { EngineeringApproach } from "@/components/EngineeringApproach";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <FeaturedProjects />
        <ServiceModalities />
        <EngineeringApproach />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
