'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import ptMessages from './locales/pt.json';
import enMessages from './locales/en.json';
import esMessages from './locales/es.json';

type Locale = 'pt' | 'en' | 'es';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

const locales: Record<Locale, Record<string, unknown>> = {
  pt: ptMessages as Record<string, unknown>,
  en: enMessages as Record<string, unknown>,
  es: esMessages as Record<string, unknown>,
};

// Deep get by dot-path like "nav.books"
function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path; // fallback: return key itself
    }
  }
  return typeof current === 'string' ? current : path;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt');

  useEffect(() => {
    const saved = (localStorage.getItem('locale') as Locale) || 'pt';
    if (saved !== locale) setLocaleState(saved);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function setLocale(newLocale: Locale) {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
  }

  function t(key: string): string {
    return getNestedValue(locales[locale], key);
  }

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
