'use client';

import { useTheme } from 'next-themes';
import { useI18n } from '@/i18n';
import { useEffect, useState } from 'react';

const SunIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="5" strokeWidth="2" />
    <path strokeWidth="2" strokeLinecap="round" d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeWidth="2" strokeLinecap="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

const SystemIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth="2" />
    <path strokeWidth="2" strokeLinecap="round" d="M8 21h8M12 17v4" />
  </svg>
);

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8" />;

  const options = [
    { value: 'light', label: t('theme.light'), Icon: SunIcon },
    { value: 'dark', label: t('theme.dark'), Icon: MoonIcon },
    { value: 'system', label: t('theme.system'), Icon: SystemIcon },
  ];

  const current = options.find((o) => o.value === theme) ?? options[2];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm transition-colors"
        style={{ color: 'var(--bb-text-2)', background: 'var(--bb-surface-2)' }}
        aria-label="Alterar tema"
      >
        <current.Icon />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div
            className="absolute right-0 top-full mt-1 w-36 rounded-xl overflow-hidden z-40"
            style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow-lg)' }}
          >
            {options.map(({ value, label, Icon }) => (
              <button
                key={value}
                onClick={() => { setTheme(value); setOpen(false); }}
                className="flex items-center gap-2.5 w-full px-3 py-2.5 text-sm text-left transition-colors hover:opacity-80"
                style={{
                  color: theme === value ? 'var(--bb-primary)' : 'var(--bb-text-2)',
                  background: theme === value ? 'var(--bb-amber-light)' : 'transparent',
                  fontWeight: theme === value ? 600 : 400,
                }}
              >
                <Icon />
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
