import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Palette, Sofa, Hammer } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const casesRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  // Service icons mapping
  const serviceIcons = [Palette, Sofa, Hammer];

  // Case studies data
  const caseStudies = [
    { key: 'park', image: '/assets/case_living_room.jpg' },
    { key: 'hudson', image: '/assets/case_kitchen.jpg' },
    { key: 'westside', image: '/assets/case_bedroom.jpg' },
    { key: 'lakeside', image: '/assets/case_bathroom.jpg' },
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const servicesEl = servicesRef.current;
    const casesEl = casesRef.current;

    if (!section || !header || !servicesEl || !casesEl) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(header,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Service cards staggered animation
      const serviceCards = servicesEl.querySelectorAll('.service-card');
      gsap.fromTo(serviceCards,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: servicesEl,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Case study cards animation
      const caseCards = casesEl.querySelectorAll('.case-card');
      gsap.fromTo(caseCards,
        { y: 80, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: casesEl,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Parallax on case study images
      caseCards.forEach((card) => {
        const img = card.querySelector('.case-image');
        if (img) {
          gsap.fromTo(img,
            { y: -20 },
            {
              y: 20,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.4,
              }
            }
          );
        }
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="services"
      className="relative bg-elegance-dark py-24 lg:py-32 z-40"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="max-w-3xl mb-16">
          <span className="text-caption block mb-4">{t('services.label')}</span>
          <h2 className="heading-section mb-6">{t('services.headline')}</h2>
          <p className="text-body text-elegance-cream/80 text-lg">
            {t('services.description')}
          </p>
        </div>

        {/* Services Grid */}
        <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {serviceIcons.map((Icon, index) => {
            const serviceKey = ['interior', 'styling', 'renovation'][index];
            const title = t(`services.items.${serviceKey}.title`) as string;
            const description = t(`services.items.${serviceKey}.description`) as string;
            
            return (
              <div 
                key={index}
                className="service-card group p-8 border border-elegance-cream/10 hover:border-elegance-gold/30 transition-all duration-500"
              >
                <Icon 
                  size={32} 
                  className="text-elegance-gold mb-6 group-hover:scale-110 transition-transform duration-300" 
                />
                <h3 className="font-display text-2xl font-semibold text-elegance-cream mb-4">
                  {title}
                </h3>
                <p className="text-body text-elegance-cream/70 mb-6">
                  {description}
                </p>
                <button className="link-underline font-body text-sm uppercase tracking-widest text-elegance-gold flex items-center gap-2">
                  {t('nav.services')}
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Download CTA */}
        <div className="flex justify-center mb-24">
          <button className="btn-secondary">
            <span className="flex items-center gap-3">
              {t('services.download')}
              <ArrowUpRight size={16} />
            </span>
          </button>
        </div>

        {/* Hairline */}
        <div className="hairline mb-16" />

        {/* Case Studies Header */}
        <div className="mb-12">
          <span className="text-caption block mb-4">{t('services.work.label')}</span>
          <h3 className="font-display text-4xl md:text-5xl font-semibold text-elegance-cream">
            {t('services.work.headline')}
          </h3>
        </div>

        {/* Case Studies Grid */}
        <div 
          ref={casesRef}
          id="work"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {caseStudies.map((study, index) => {
            const title = t(`services.work.cases.${study.key}.title`) as string;
            const category = t(`services.work.cases.${study.key}.category`) as string;
            
            return (
              <div 
                key={index}
                className="case-card group cursor-pointer overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden mb-4">
                  <img 
                    src={study.image}
                    alt={title}
                    className="case-image w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-elegance-dark/20 group-hover:bg-elegance-dark/0 transition-colors duration-500" />
                </div>

                {/* Content */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-display text-xl font-semibold text-elegance-cream mb-1 group-hover:text-elegance-gold transition-colors">
                      {title}
                    </h4>
                    <span className="text-caption">{category}</span>
                  </div>
                  <ArrowUpRight 
                    size={20} 
                    className="text-elegance-cream/50 group-hover:text-elegance-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
