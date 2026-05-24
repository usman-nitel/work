import { ThemeProvider } from "./components/ThemeContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProjectShowcase from "./components/ProjectShowcase";
import TechnicalSkills from "./components/TechnicalSkills";
import TestimonialCarousel from "./components/TestimonialCarousel";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <ProjectShowcase />
        <TechnicalSkills />
        <TestimonialCarousel />
        <ContactForm />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

