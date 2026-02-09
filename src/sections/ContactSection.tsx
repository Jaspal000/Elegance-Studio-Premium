import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Instagram, Send, Check } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: '',
    budget: '',
    message: '',
  });
  const { t, locale } = useLanguage();

  // Budget options based on locale
  const budgetOptions = locale === 'fr' ? {
    '50k-100k': '50 000 € - 100 000 €',
    '100k-250k': '100 000 € - 250 000 €',
    '250k-500k': '250 000 € - 500 000 €',
    '500k+': '500 000 €+',
  } : {
    '50k-100k': '$50k - $100k',
    '100k-250k': '$100k - $250k',
    '250k-500k': '$250k - $500k',
    '500k+': '$500k+',
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const leftCol = leftColRef.current;
    const form = formRef.current;

    if (!section || !leftCol || !form) return;

    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(leftCol,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Form animation
      gsap.fromTo(form,
        { x: 40, opacity: 0, y: 20 },
        {
          x: 0,
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            toggleActions: 'play none none reverse',
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        location: '',
        budget: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section 
      ref={sectionRef}
      id="contact"
      className="relative bg-elegance-dark py-24 lg:py-32 z-[60]"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column */}
          <div 
            ref={leftColRef}
            className="lg:col-span-5"
          >
            <span className="text-caption block mb-4">{t('contact.label')}</span>
            <h2 className="heading-section mb-6">
              {t('contact.headline')}
            </h2>
            <p className="text-body text-elegance-cream/80 mb-10">
              {t('contact.description')}
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <a 
                href={`mailto:${t('contact.details.email')}`}
                className="flex items-center gap-4 text-elegance-cream/80 hover:text-elegance-gold transition-colors group"
              >
                <Mail size={20} className="text-elegance-gold" />
                <span className="font-body">{t('contact.details.email')}</span>
              </a>
              <div className="flex items-center gap-4 text-elegance-cream/80">
                <MapPin size={20} className="text-elegance-gold" />
                <span className="font-body">{t('contact.details.locations')}</span>
              </div>
              <a 
                href="https://instagram.com/projectelegance"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 text-elegance-cream/80 hover:text-elegance-gold transition-colors"
              >
                <Instagram size={20} className="text-elegance-gold" />
                <span className="font-body">{t('contact.details.instagram')}</span>
              </a>
            </div>

            {/* Office Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src="/assets/contact_office.jpg"
                alt="Design studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7">
            <form 
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-elegance-dark/50 border border-elegance-cream/10 p-8 lg:p-10"
            >
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-elegance-gold/20 flex items-center justify-center mb-6">
                    <Check size={32} className="text-elegance-gold" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-elegance-cream mb-2">
                    {t('contact.form.success.title')}
                  </h3>
                  <p className="text-body text-elegance-cream/70">
                    {t('contact.form.success.message')}
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Name */}
                    <div>
                      <label className="text-caption block mb-2">{t('contact.form.name.label')}</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-elegance"
                        placeholder={t('contact.form.name.placeholder')}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="text-caption block mb-2">{t('contact.form.email.label')}</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-elegance"
                        placeholder={t('contact.form.email.placeholder')}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {/* Location */}
                    <div>
                      <label className="text-caption block mb-2">{t('contact.form.location.label')}</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="input-elegance"
                        placeholder={t('contact.form.location.placeholder')}
                      />
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="text-caption block mb-2">{t('contact.form.budget.label')}</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="input-elegance appearance-none cursor-pointer"
                      >
                        <option value="">{t('contact.form.budget.placeholder')}</option>
                        {Object.entries(budgetOptions).map(([key, label]) => (
                          <option key={key} value={key}>{label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-8">
                    <label className="text-caption block mb-2">{t('contact.form.message.label')}</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="input-elegance resize-none"
                      placeholder={t('contact.form.message.placeholder')}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn-premium w-full md:w-auto"
                  >
                    <span className="flex items-center justify-center gap-3">
                      {t('contact.form.submit')}
                      <Send size={16} />
                    </span>
                  </button>
                </>
              )}
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-elegance-cream/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="font-display text-lg font-semibold text-elegance-cream">
              {t('nav.logo')}
            </span>
            <span className="text-body text-elegance-cream/50 text-sm">
              {t('footer.copyright')}
            </span>
            <div className="flex items-center gap-6">
              <a href="#" className="text-caption hover:text-elegance-gold transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="text-caption hover:text-elegance-gold transition-colors">{t('footer.terms')}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
