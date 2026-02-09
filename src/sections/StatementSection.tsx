import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface StatementSectionProps {
  id: string;
  statementKey: 'refinement' | 'design' | 'beauty' | 'style' | 'grace' | 'charm' | 'innovation';
  image: string;
  textPosition: 'left' | 'right';
  zIndex: number;
}

const StatementSection = ({
  id,
  statementKey,
  image,
  textPosition,
  zIndex,
}: StatementSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const { t } = useLanguage();

  // Get translated content
  const label = t(`statements.${statementKey}.label`) as string;
  const headline = t(`statements.${statementKey}.headline`) as string;
  const body = t(`statements.${statementKey}.description`) as string;
  const cta = t(`statements.${statementKey}.cta`) as string;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const textBlock = textBlockRef.current;
    const labelEl = labelRef.current;
    const headlineEl = headlineRef.current;
    const bodyEl = bodyRef.current;
    const ctaEl = ctaRef.current;

    if (!section || !bg || !textBlock || !labelEl || !headlineEl || !bodyEl || !ctaEl) return;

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
      // Background entrance based on position
      const bgStartX = textPosition === 'left' ? '60vw' : '-60vw';
      scrollTl.fromTo(bg,
        { x: bgStartX, opacity: 0, scale: 1.08 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Text block entrance
      const textStartX = textPosition === 'left' ? '-40vw' : '50vw';
      const textStartY = textPosition === 'left' ? '40vh' : '0';
      scrollTl.fromTo(textBlock,
        { x: textStartX, y: textStartY, opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      // Stagger text elements
      scrollTl.fromTo(labelEl,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      scrollTl.fromTo(headlineEl,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.16
      );

      scrollTl.fromTo(bodyEl,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.20
      );

      scrollTl.fromTo(ctaEl,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.24
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      const bgEndX = textPosition === 'left' ? '-10vw' : '10vw';
      scrollTl.fromTo(bg,
        { x: 0, opacity: 1 },
        { x: bgEndX, opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      const textEndX = textPosition === 'left' ? '10vw' : '-12vw';
      const textEndY = textPosition === 'left' ? '-16vh' : '-14vh';
      scrollTl.fromTo(textBlock,
        { x: 0, y: 0, opacity: 1 },
        { x: textEndX, y: textEndY, opacity: 0.2, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, [textPosition]);

  const textPositionClasses = textPosition === 'left' 
    ? 'left-[6vw] top-[22vh] w-[38vw]'
    : 'left-[56vw] top-[22vh] w-[38vw]';

  const gradientOverlay = textPosition === 'left'
    ? 'bg-gradient-to-r from-elegance-dark/60 via-elegance-dark/30 to-transparent'
    : 'bg-gradient-to-l from-elegance-dark/60 via-elegance-dark/30 to-transparent';

  const handleCtaClick = () => {
    if (statementKey === 'refinement' || statementKey === 'design' || statementKey === 'beauty' || statementKey === 'style') {
      const work = document.getElementById('work');
      work?.scrollIntoView({ behavior: 'smooth' });
    } else {
      const contact = document.getElementById('contact');
      contact?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={sectionRef}
      id={id}
      className="section-pinned"
      style={{ zIndex }}
    >
      {/* Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 gpu"
      >
        <img 
          src={image}
          alt={headline}
          className="img-cinematic"
        />
        <div className={`absolute inset-0 ${gradientOverlay}`} />
      </div>

      {/* Text Block */}
      <div 
        ref={textBlockRef}
        className={`absolute ${textPositionClasses} gpu`}
      >
        {/* Label */}
        <span 
          ref={labelRef}
          className="text-caption block mb-4"
        >
          {label}
        </span>

        {/* Headline */}
        <h2 
          ref={headlineRef}
          className="heading-section mb-6"
        >
          {headline}
        </h2>

        {/* Body */}
        <p 
          ref={bodyRef}
          className="text-body text-elegance-cream/80 mb-8 max-w-md"
        >
          {body}
        </p>

        {/* CTA */}
        <button 
          ref={ctaRef}
          onClick={handleCtaClick}
          className="btn-secondary group"
        >
          <span className="flex items-center gap-3">
            {cta}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default StatementSection;
