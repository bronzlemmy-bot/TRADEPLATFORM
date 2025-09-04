import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // Fade-in animation on scroll
    const handleScrollAnimations = () => {
      const elements = document.querySelectorAll('.fade-in');
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('visible');
        }
      });
    };

    // Initialize scroll animations
    handleScrollAnimations();
    window.addEventListener('scroll', handleScrollAnimations);

    return () => window.removeEventListener('scroll', handleScrollAnimations);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <About />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}
