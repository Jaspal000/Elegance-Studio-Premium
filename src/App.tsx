import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Context
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';

// Components
import Navigation from '@/components/Navigation';
import ScrollProgress from '@/components/ScrollProgress';

// Sections
import HeroSection from '@/sections/HeroSection';
import PhilosophySection from '@/sections/PhilosophySection';
import StatementSection from '@/sections/StatementSection';
import ServicesSection from '@/sections/ServicesSection';
import TestimonialSection from '@/sections/TestimonialSection';
import ContactSection from '@/sections/ContactSection';

// Hooks
import useLenis from '@/hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

// Statement sections data
const statementSections = [
  {
    id: 'refinement',
    statementKey: 'refinement' as const,
    image: '/assets/refinement_portrait.jpg',
    textPosition: 'left' as const,
    zIndex: 30,
  },
  {
    id: 'design',
    statementKey: 'design' as const,
    image: '/assets/design_portrait.jpg',
    textPosition: 'right' as const,
    zIndex: 40,
  },
  {
    id: 'beauty',
    statementKey: 'beauty' as const,
    image: '/assets/beauty_portrait.jpg',
    textPosition: 'left' as const,
    zIndex: 50,
  },
  {
    id: 'style',
    statementKey: 'style' as const,
    image: '/assets/style_portrait.jpg',
    textPosition: 'right' as const,
    zIndex: 60,
  },
  {
    id: 'grace',
    statementKey: 'grace' as const,
    image: '/assets/grace_portrait.jpg',
    textPosition: 'left' as const,
    zIndex: 70,
  },
  {
    id: 'charm',
    statementKey: 'charm' as const,
    image: '/assets/charm_portrait.jpg',
    textPosition: 'right' as const,
    zIndex: 80,
  },
  {
    id: 'innovation',
    statementKey: 'innovation' as const,
    image: '/assets/innovation_portrait.jpg',
    textPosition: 'left' as const,
    zIndex: 90,
  },
];

// Main App Content Component
const AppContent = () => {
  const { isTransitioning } = useLanguage();
  
  // Initialize Lenis smooth scrolling
  useLenis();

  // Global scroll snap for pinned sections
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with small buffer)
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            // If not in a pinned section, allow free scroll
            if (!inPinned) return value;

            // Find nearest pinned center
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Scroll Progress */}
      <ScrollProgress />

      {/* Navigation */}
      <Navigation />

      {/* Main Content with Language Transition */}
      <main 
        className={`relative transition-opacity duration-200 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Hero Section */}
        <HeroSection />

        {/* Philosophy Section */}
        <PhilosophySection />

        {/* Statement Sections */}
        {statementSections.map((section) => (
          <StatementSection
            key={section.id}
            {...section}
          />
        ))}

        {/* Services Section (Flowing) */}
        <ServicesSection />

        {/* Testimonial Section */}
        <TestimonialSection />

        {/* Contact Section (Flowing) */}
        <ContactSection />
      </main>
    </div>
  );
};

// Root App Component with Language Provider
function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
