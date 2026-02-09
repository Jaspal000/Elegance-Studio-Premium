import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: t('nav.studio') as string, id: 'philosophy' },
    { label: t('nav.services') as string, id: 'services' },
    { label: t('nav.work') as string, id: 'work' },
    { label: t('nav.contact') as string, id: 'contact' },
  ];

  return (
    <>
      {/* Main Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? 'glass py-4' : 'py-6 bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('hero')}
            className="font-display text-xl font-semibold text-elegance-cream tracking-tight hover:text-elegance-gold transition-colors"
          >
            {t('nav.logo')}
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="link-underline font-body text-sm uppercase tracking-widest text-elegance-cream/80 hover:text-elegance-cream transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right side: Language + Menu */}
          <div className="flex items-center gap-4">
            {/* Language Selector - Desktop */}
            <div className="hidden md:block">
              <LanguageSelector variant="pill" />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-elegance-cream hover:text-elegance-gold transition-colors"
              aria-label={isMenuOpen ? (t('nav.close') as string) : (t('nav.menu') as string)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Desktop Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="hidden md:block font-body text-sm uppercase tracking-widest text-elegance-cream/80 hover:text-elegance-cream transition-colors"
            >
              {t('nav.menu')}
            </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div 
        className={`fixed inset-0 z-50 bg-elegance-dark/98 backdrop-blur-2xl transition-all duration-500 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-full h-full flex flex-col">
          {/* Menu Header */}
          <div className="w-full px-6 lg:px-12 py-6 flex items-center justify-between">
            <span className="font-display text-xl font-semibold text-elegance-cream tracking-tight">
              {t('nav.logo')}
            </span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-elegance-cream hover:text-elegance-gold transition-colors"
              aria-label={t('nav.close') as string}
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 flex flex-col items-center justify-center gap-8">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-display text-5xl md:text-7xl font-semibold text-elegance-cream hover:text-elegance-gold transition-colors uppercase tracking-tight"
                style={{
                  transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms',
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="w-full px-6 lg:px-12 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Language Selector - Mobile */}
              <div className="md:hidden">
                <LanguageSelector variant="menu" />
              </div>
              
              <span className="font-body text-sm text-elegance-cream/60">
                hello@projectelegance.studio
              </span>
              <span className="font-body text-sm text-elegance-cream/60">
                New York • Los Angeles
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
