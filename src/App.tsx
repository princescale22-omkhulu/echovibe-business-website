import { useCallback, useRef, useState } from 'react';
import { AboutMeSection } from './components/AboutMeSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrivacyExamplesSection } from './components/PrivacyExamplesSection';
import { ServicesSection } from './components/ServicesSection';
import { WaveDivider } from './components/WaveDivider';
import { WhyEchoVibeSection } from './components/WhyEchoVibeSection';
import { ServiceOptionValue } from './data/agencyData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOptionValue>(
    'Social Media Marketing (R6,000/month)'
  );
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerOffset = 80;
    const elementPosition =
      element.getBoundingClientRect().top + window.pageYOffset;

    window.scrollTo({
      top: Math.max(0, elementPosition - headerOffset),
      behavior: 'smooth',
    });
  }, []);

  const handleSelectServiceAndContact = useCallback(
    (service: ServiceOptionValue) => {
      setSelectedService(service);
      scrollToSection('contact');
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF8F7] text-[#1C1B1B]">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          onExploreServices={() => scrollToSection('services')}
        />

        <WaveDivider variant="surface-to-cream" />

        <AboutSection />

        <WaveDivider variant="cream-to-surface" />

        <ServicesSection
          selectedService={selectedService}
          onSelectService={handleSelectServiceAndContact}
        />

        <WhyEchoVibeSection />

        <PrivacyExamplesSection
          onRequestExamples={() =>
            handleSelectServiceAndContact('Request Portfolio Examples')
          }
        />

        <ContactSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
          nameInputRef={nameInputRef}
        />

        <AboutMeSection
          onConnectClick={() => {
            scrollToSection('contact');
            window.setTimeout(() => {
              nameInputRef.current?.focus({ preventScroll: true });
            }, 450);
          }}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectService={handleSelectServiceAndContact}
      />
    </div>
  );
}
