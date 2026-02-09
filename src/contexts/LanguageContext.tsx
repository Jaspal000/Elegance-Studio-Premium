import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type Locale = 'fr' | 'en';

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  isTransitioning: boolean;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Import translations
import frTranslations from '@/locales/fr.json';
import enTranslations from '@/locales/en.json';

const translations: Record<Locale, typeof frTranslations> = {
  fr: frTranslations,
  en: enTranslations,
};

// Storage key for persistence
const STORAGE_KEY = 'elegance-language-preference';

interface LanguageProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

// Helper function to get nested value from object
const getNestedValue = (obj: unknown, path: string[]): unknown => {
  let current = obj;
  for (const key of path) {
    if (current && typeof current === 'object' && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return undefined;
    }
  }
  return current;
};

export const LanguageProvider = ({ 
  children, 
  initialLocale = 'fr' 
}: LanguageProviderProps) => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Load saved preference on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (savedLocale && (savedLocale === 'fr' || savedLocale === 'en')) {
      setLocaleState(savedLocale);
    }
  }, []);

  // Translation function - always returns string
  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    
    // Try current locale first
    const value = getNestedValue(translations[locale], keys);
    if (typeof value === 'string') {
      return value;
    }
    
    // Fallback to French
    const fallbackValue = getNestedValue(translations.fr, keys);
    if (typeof fallbackValue === 'string') {
      return fallbackValue;
    }
    
    // Return key as last resort
    return key;
  }, [locale]);

  // Set locale with transition
  const setLocale = useCallback((newLocale: Locale) => {
    if (newLocale === locale) return;
    
    // Start transition
    setIsTransitioning(true);
    
    // Fade out
    setTimeout(() => {
      setLocaleState(newLocale);
      localStorage.setItem(STORAGE_KEY, newLocale);
      
      // Update document language
      document.documentElement.lang = newLocale === 'fr' ? 'fr-FR' : 'en';
      
      // Update meta tags
      updateMetaTags(newLocale);
      
      // Fade in
      setTimeout(() => {
        setIsTransitioning(false);
      }, 200);
    }, 150);
  }, [locale]);

  // Update meta tags based on locale
  const updateMetaTags = (currentLocale: Locale) => {
    const meta = translations[currentLocale].meta;
    
    // Update title
    document.title = meta.title;
    
    // Update description
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', meta.description);
    }
    
    // Update keywords
    const keywordsMeta = document.querySelector('meta[name="keywords"]');
    if (keywordsMeta) {
      keywordsMeta.setAttribute('content', meta.keywords);
    }
    
    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', meta.title);
    }
    
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', meta.description);
    }
  };

  // Set initial document language
  useEffect(() => {
    document.documentElement.lang = locale === 'fr' ? 'fr-FR' : 'en';
    updateMetaTags(locale);
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale, isTransitioning, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// Custom hook to use language context
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
