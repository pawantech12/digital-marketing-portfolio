import About from "@/components/AboutSection";
import Contact from "@/components/ContactSection";
import Hero from "@/components/HeroSection";
import Results from "@/components/ResultsSection";
import Services from "@/components/ServicesSection";
import SkillsTools from "@/components/SkillsToolsSection";
import Testimonials from "@/components/TestimonialsSection";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Results />
      <SkillsTools />
      <Testimonials />
      <About />
      <Contact />
    </main>
  );
}
