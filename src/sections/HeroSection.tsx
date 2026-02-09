import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const scrollIndicator = scrollIndicatorRef.current;
    const wipe = wipeRef.current;

    if (!section || !bg || !headline || !subheadline || !cta || !scrollIndicator || !wipe) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation on load
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background entrance
      loadTl.fromTo(bg, 
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.2 }
      );

      // Headline entrance (word by word)
      const words = headline.querySelectorAll('.word');
      loadTl.fromTo(words,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 },
        '-=0.8'
      );

      // Subheadline entrance
      loadTl.fromTo(subheadline,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      );

      // CTA entrance
      loadTl.fromTo(cta,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.3'
      );

      // Scroll indicator entrance
      loadTl.fromTo(scrollIndicator,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.2'
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset elements when scrolling back to top
            gsap.set([headline, subheadline, cta], { x: 0, opacity: 1 });
            gsap.set(bg, { scale: 1, x: 0 });
            gsap.set(wipe, { x: '100%' });
          }
        }
      });

      // ENTRANCE (0-30%): Hold (already visible from load)
      // SETTLE (30-70%): Static
      
      // EXIT (70-100%)
      // Headline block exit
      scrollTl.fromTo([headline, subheadline, cta],
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Background drift
      scrollTl.fromTo(bg,
        { scale: 1, x: 0 },
        { scale: 1.08, x: '-6vw', ease: 'none' },
        0.7
      );

      // Bronze wipe transition
      scrollTl.fromTo(wipe,
        { x: '100%' },
        { x: '0%', ease: 'power2.inOut' },
        0.78
      );

      // Scroll indicator fade
      scrollTl.fromTo(scrollIndicator,
        { opacity: 1 },
        { opacity: 0, ease: 'none' },
        0.6
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('philosophy');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id="hero"
      className="section-pinned z-10"
    >
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 gpu"
      >
        <img 
          src="/assets/hero_portrait.jpg" 
          alt={t('hero.headline') as string}
          className="img-cinematic"
        />
        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-elegance-dark/70 via-elegance-dark/30 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="w-full px-6 lg:px-[6vw]">
          <div className="max-w-[44vw]">
            {/* Headline */}
            <h1 
              ref={headlineRef}
              className="heading-hero mb-6"
            >
              <span className="word inline-block">{t('hero.headline')}</span>
            </h1>

            {/* Subheadline */}
            <p 
              ref={subheadlineRef}
              className="font-body text-lg md:text-xl text-elegance-cream/90 mb-8 max-w-md"
            >
              {t('hero.description')}
            </p>

            {/* CTA */}
            <div ref={ctaRef}>
              <button 
                onClick={() => {
                  const contact = document.getElementById('contact');
                  contact?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-premium"
              >
                <span>{t('hero.cta')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-[6vh] right-[6vw] flex items-center gap-3 text-elegance-cream/60"
      >
        <button 
          onClick={scrollToNext}
          className="font-body text-micro uppercase flex items-center gap-3 hover:text-elegance-gold transition-colors"
        >
          <span>{t('hero.scroll')}</span>
          <ArrowDown size={16} className="animate-bounce" />
        </button>
      </div>

      {/* Bronze Wipe Transition */}
      <div 
        ref={wipeRef}
        className="absolute inset-0 bg-elegance-bronze z-20"
        style={{ transform: 'translateX(100%)' }}
      />
    </section>
  );
};

export default HeroSection;
