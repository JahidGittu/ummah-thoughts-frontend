import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import bn from './locales/bn.json';

/**
 * Always initialize on 'en' so Server SSR and initial Client hydration render
 * identically (zero React hydration mismatches). Providers then switches cleanly
 * in useEffect after hydration via detectPreferredLanguage().
 */
i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    bn: { translation: bn },
  },
  lng: 'en',
  fallbackLng: 'en',
  supportedLngs: ['en', 'bn'],
  interpolation: {
    escapeValue: false,
  },
});

export function detectPreferredLanguage(): 'en' | 'bn' {
  if (typeof window === 'undefined') return 'en';

  const stored = localStorage.getItem('i18nextLng');
  if (stored === 'bn' || stored === 'en') return stored;

  const browserLang = navigator.language || (navigator as any).userLanguage;
  if (typeof browserLang === 'string' && browserLang.startsWith('bn')) {
    return 'bn';
  }

  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (timezone === 'Asia/Dhaka') return 'bn';
  } catch {
    // Ignore timezone lookup errors
  }

  return 'en';
}

export default i18n;

export const changeLanguage = (lng: string) => {
  i18n.changeLanguage(lng);
  if (typeof window !== 'undefined') {
    localStorage.setItem('i18nextLng', lng);
    document.documentElement.lang = lng;
  }
};

export const getCurrentLanguage = () => i18n.language;

export const isRTL = () => ['ar', 'fa', 'ur'].includes(i18n.language);
