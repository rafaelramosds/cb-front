'use client';

import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { useAuthStore } from '@/store/auth.store';
import { useI18n } from '@/i18n';

export function Footer() {
  const { isAuthenticated } = useAuthStore();
  const { t } = useI18n();

  return (
    <footer
      className="mt-16 border-t"
      style={{ background: 'var(--bb-surface)', borderColor: 'var(--bb-border)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <Logo size="sm" showTagline />
          </div>

          <nav className="flex items-center gap-6 text-sm" style={{ color: 'var(--bb-text-3)' }}>
            <Link href="/" className="hover:opacity-80 transition-opacity">{t('nav.home')}</Link>
            <Link href="/books" className="hover:opacity-80 transition-opacity">{t('nav.books')}</Link>
            {isAuthenticated ? (
              <Link href="/profile" className="hover:opacity-80 transition-opacity">{t('nav.profile')}</Link>
            ) : (
              <Link href="/auth/login" className="hover:opacity-80 transition-opacity">{t('nav.login')}</Link>
            )}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t text-center text-xs" style={{ borderColor: 'var(--bb-border)', color: 'var(--bb-text-3)' }}>
          © {new Date().getFullYear()} BookBox by Controlbox. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

