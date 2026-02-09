import React from 'react';
import { useLanguage, type Locale } from '@/contexts/LanguageContext';

// SVG Flag Components
const FrenchFlag: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    <path fill="#ED2939" d="M36 27a4 4 0 0 1-4 4h-8V5h8a4 4 0 0 1 4 4v18z" />
    <path fill="#002495" d="M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5H4z" />
    <path fill="#EEE" d="M12 5h12v26H12z" />
  </svg>
);

const EnglishFlag: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
    <path fill="#00247D" d="M36 27a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v18z" />
    <path fill="#FFF" d="M36 27V9a4 4 0 0 0-4-4H4a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4zM21.333 18L36 9.446V9a4 4 0 0 0-4-4h-.446L18 14.667 4.446 5H4a4 4 0 0 0-4 4v.446L14.667 18 0 26.554V27a4 4 0 0 0 4 4h.446L18 21.333 31.554 31H32a4 4 0 0 0 4-4v-.446L21.333 18z" />
    <path fill="#CF1B2B" d="M21.333 18L36 26.554V27a4 4 0 0 1-4 4h-.446L18 21.333V31h-4.446L4.446 31H4a4 4 0 0 1-4-4v-.446L14.667 18H0v-4.446L14.667 5H0a4 4 0 0 1 4-4h.446L13.554 5H18V.446L31.554 5H32a4 4 0 0 1 4 4v.446L21.333 14H36v4h-4.667z" />
    <path fill="#FFF" d="M18 5v13H0v4h18v13h4V22h18v-4H22V5z" />
    <path fill="#CF1B2B" d="M18 5v13H0v4h18v13h4V22h18v-4H22V5z" />
  </svg>
);

interface LanguageOption {
  code: Locale;
  label: string;
  Flag: React.FC<{ className?: string }>;
}

const languages: LanguageOption[] = [
  { code: 'fr', label: 'FR', Flag: FrenchFlag },
  { code: 'en', label: 'EN', Flag: EnglishFlag },
];

interface LanguageSelectorProps {
  variant?: 'pill' | 'menu';
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'pill' }) => {
  const { locale, setLocale, isTransitioning } = useLanguage();

  const handleLanguageChange = (newLocale: Locale) => {
    if (newLocale !== locale && !isTransitioning) {
      setLocale(newLocale);
    }
  };

  if (variant === 'menu') {
    return (
      <div className="flex flex-col gap-3">
        <span className="text-caption text-elegance-cream/50 mb-2">
          {locale === 'fr' ? 'Langue' : 'Language'}
        </span>
        {languages.map((lang) => {
          const isActive = locale === lang.code;
          return (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              disabled={isTransitioning}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-elegance-gold/20 text-elegance-gold'
                  : 'text-elegance-cream/70 hover:bg-elegance-cream/5 hover:text-elegance-cream'
              }`}
            >
              <lang.Flag className="w-6 h-6 rounded-sm overflow-hidden" />
              <span className="font-body text-sm font-medium">{lang.label}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-elegance-gold" />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // Pill variant (navbar)
  return (
    <div 
      className="flex items-center gap-1 p-1 rounded-full backdrop-blur-md bg-elegance-dark/60 border border-elegance-cream/10"
      role="group"
      aria-label={locale === 'fr' ? 'Sélecteur de langue' : 'Language selector'}
    >
      {languages.map((lang) => {
        const isActive = locale === lang.code;
        return (
          <button
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            disabled={isTransitioning}
            className={`
              relative flex items-center gap-1.5 px-3 py-1.5 rounded-full
              font-body text-xs font-semibold uppercase tracking-wider
              transition-all duration-200 ease-out
              ${isActive 
                ? 'text-elegance-dark bg-elegance-gold' 
                : 'text-elegance-cream/70 hover:text-elegance-cream hover:bg-elegance-cream/5'
              }
              ${isTransitioning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
            aria-pressed={isActive}
            aria-label={`${locale === 'fr' ? 'Changer en' : 'Switch to'} ${lang.label}`}
          >
            <lang.Flag className="w-4 h-4 rounded-sm overflow-hidden" />
            <span>{lang.label}</span>
            {isActive && (
              <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-elegance-dark/30 rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSelector;
