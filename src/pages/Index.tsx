
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PitchDeck from "@/components/PitchDeck";
import StartupMomentum from "@/components/StartupMomentum";
import WhyChooseInfraWatch from "@/components/WhyChooseInfraWatch";
import FounderTrust from "@/components/FounderTrust";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Solutions from "@/components/Solutions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useState, useEffect } from "react";

const Index = () => {
  const [sectionsVisible, setSectionsVisible] = useState({
    pitch: false,
    momentum: false,
    why: false,
    trust: false,
    services: false,
    solutions: false,
    contact: false
  });

  useEffect(() => {
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          setSectionsVisible(prev => ({
            ...prev,
            [sectionId]: true
          }));
        }
      });
    }, observerOptions);

    // Observe sections with IDs
    const sectionsToObserve = ['pitch', 'momentum', 'why', 'trust', 'services', 'solutions', 'contact'];
    sectionsToObserve.forEach(sectionId => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <SEO />
      <Header />
      <Hero />
      <section id="pitch" className={`transition-all duration-1000 ${sectionsVisible.pitch ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <PitchDeck />
      </section>
      <section id="momentum" className={`transition-all duration-1000 delay-200 ${sectionsVisible.momentum ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <StartupMomentum />
      </section>
      <section id="why" className={`transition-all duration-1000 delay-400 ${sectionsVisible.why ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <WhyChooseInfraWatch />
      </section>
      <section id="trust" className={`transition-all duration-1000 delay-500 ${sectionsVisible.trust ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <FounderTrust />
      </section>
      <Stats />

      <div 
        id="services" 
        className={`transition-all duration-1000 ${sectionsVisible.services ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <Services />
      </div>
      
      <div 
        id="solutions" 
        className={`transition-all duration-1000 delay-300 ${sectionsVisible.solutions ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <Solutions />
      </div>
      
      <div 
        id="contact" 
        className={`transition-all duration-1000 delay-500 ${sectionsVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <Contact />
      </div>
      
      <Footer />
    </div>
  );
};

export default Index;
