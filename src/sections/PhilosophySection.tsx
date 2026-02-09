import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const PhilosophySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    const textBlock = textBlockRef.current;
    const label = labelRef.current;
    const headline = headlineRef.current;
    const body = bodyRef.current;
    const cta = ctaRef.current;

    if (!section || !portrait || !textBlock || !label || !headline || !body || !cta) return;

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
      // Portrait entrance from left
      scrollTl.fromTo(portrait,
        { x: '-60vw', opacity: 0, scale: 1.06 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Text block entrance from right with stagger
      scrollTl.fromTo(textBlock,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Individual text elements stagger
      scrollTl.fromTo(label,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(headline,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      scrollTl.fromTo(body,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      scrollTl.fromTo(cta,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.22
      );

      // SETTLE (30-70%): Hold position

      // EXIT (70-100%)
      scrollTl.fromTo(portrait,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(textBlock,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0.2, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="philosophy"
      className="section-pinned z-20 bg-elegance-bronze"
    >
      {/* Left Portrait */}
      <div 
        ref={portraitRef}
        className="absolute left-0 top-0 w-[52vw] h-full gpu"
      >
        <img 
          src="/assets/philosophy_portrait.jpg" 
          alt={t('philosophy.headline') as string}
          className="img-cinematic"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-elegance-bronze/50" />
      </div>

      {/* Right Text Block */}
      <div 
        ref={textBlockRef}
        className="absolute left-[58vw] top-[22vh] w-[34vw] gpu"
      >
        {/* Label */}
        <span 
          ref={labelRef}
          className="text-caption block mb-4"
        >
          {t('philosophy.label')}
        </span>

        {/* Headline */}
        <h2 
          ref={headlineRef}
          className="heading-section mb-6"
        >
          {t('philosophy.headline')}
        </h2>

        {/* Body */}
        <p 
          ref={bodyRef}
          className="text-body text-elegance-cream/80 mb-8 max-w-md"
        >
          {t('philosophy.description')}
        </p>

        {/* CTA */}
        <button 
          ref={ctaRef}
          onClick={() => {
            const services = document.getElementById('services');
            services?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="btn-secondary group"
        >
          <span className="flex items-center gap-3">
            {t('philosophy.cta')}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default PhilosophySection;
