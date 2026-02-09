import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const TestimonialSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const quoteBlockRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const attributionRef = useRef<HTMLParagraphElement>(null);
  const ctaRowRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const quoteBlock = quoteBlockRef.current;
    const quote = quoteRef.current;
    const attribution = attributionRef.current;
    const ctaRow = ctaRowRef.current;

    if (!section || !bg || !quoteBlock || !quote || !attribution || !ctaRow) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0-30%)
      // Background entrance
      scrollTl.fromTo(bg,
        { x: '60vw', opacity: 0, scale: 1.08 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Quote block entrance
      scrollTl.fromTo(quoteBlock,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );

      // Stagger quote elements
      scrollTl.fromTo(quote,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      scrollTl.fromTo(attribution,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      scrollTl.fromTo(ctaRow,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.22
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(bg,
        { scale: 1, opacity: 1 },
        { scale: 1.05, opacity: 0.35, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(quoteBlock,
        { y: 0, opacity: 1 },
        { y: '-12vh', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="section-pinned z-50"
    >
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 gpu"
      >
        <img 
          src="/assets/testimonial_portrait.jpg"
          alt="Client testimonial"
          className="img-cinematic"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-elegance-dark/70 via-elegance-dark/40 to-transparent" />
      </div>

      {/* Quote Block */}
      <div 
        ref={quoteBlockRef}
        className="absolute left-[6vw] top-[24vh] w-[40vw] gpu"
      >
        {/* Quote */}
        <blockquote 
          ref={quoteRef}
          className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-elegance-cream leading-tight mb-8"
        >
          "{t('testimonial.quote')}"
        </blockquote>

        {/* Attribution */}
        <p 
          ref={attributionRef}
          className="text-caption mb-10"
        >
          {t('testimonial.attribution')}
        </p>

        {/* CTA Row */}
        <div ref={ctaRowRef} className="flex flex-wrap gap-4">
          <button 
            onClick={() => {
              const contact = document.getElementById('contact');
              contact?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-premium"
          >
            <span>{t('testimonial.ctaPrimary')}</span>
          </button>
          <button className="btn-secondary">
            <span className="flex items-center gap-3">
              {t('testimonial.ctaSecondary')}
              <ArrowRight size={16} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
