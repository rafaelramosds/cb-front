'use client';

import { useI18n } from '@/i18n';
import { useState } from 'react';

const FLAGS: Record<string, string> = { pt: '🇧🇷', en: '🇺🇸', es: '🇪🇸' };
const LABELS: Record<string, string> = { pt: 'PT', en: 'EN', es: 'ES' };

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors"
        style={{ color: 'var(--bb-text-2)', background: 'var(--bb-surface-2)' }}
        aria-label="Alterar idioma"
      >
        <span className="text-base leading-none">{FLAGS[locale]}</span>
        <span className="text-xs">{LABELS[locale]}</span>
        <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 top-full mt-1 w-32 rounded-xl overflow-hidden z-40"
            style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow-lg)' }}
          >
            {(['pt', 'en', 'es'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => { setLocale(lang); setOpen(false); }}
                className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-left transition-colors hover:opacity-80"
                style={{
                  color: locale === lang ? 'var(--bb-primary)' : 'var(--bb-text-2)',
                  background: locale === lang ? 'var(--bb-amber-light)' : 'transparent',
                  fontWeight: locale === lang ? 600 : 400,
                }}
              >
                <span className="text-base">{FLAGS[lang]}</span>
                <span>{LABELS[lang]}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
