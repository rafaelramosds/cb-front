'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/store/auth.store';
import { useI18n } from '@/i18n';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

export function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) router.push(`/books?q=${encodeURIComponent(q)}`);
  };

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/books', label: t('nav.books') },
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{ background: 'var(--bb-surface)', borderColor: 'var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}
    >
      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo size="sm" />
          </Link>

          {/* Search bar — desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-lg mx-4 items-center rounded-xl overflow-hidden border transition-colors focus-within:border-amber-400"
            style={{ background: 'var(--bb-surface-2)', borderColor: 'var(--bb-border)' }}
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
              className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:opacity-50"
              style={{ color: 'var(--bb-text)' }}
            />
            <button
              type="submit"
              className="px-4 py-2.5 transition-colors"
              style={{ color: 'var(--bb-text-3)' }}
              aria-label="Buscar"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" strokeWidth="2" />
                <path strokeWidth="2" strokeLinecap="round" d="M21 21l-4.35-4.35" />
              </svg>
            </button>
          </form>

          {/* Spacer for mobile */}
          <div className="flex-1 md:hidden" />

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />

            {/* Auth — desktop */}
            <div className="hidden md:flex items-center gap-2 ml-1">
              {isAuthenticated ? (
                <>
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:opacity-80"
                    style={{ color: 'var(--bb-text-2)' }}
                  >
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: 'var(--bb-primary)', color: '#fff' }}
                    >
                      {user?.username?.[0]?.toUpperCase() ?? 'U'}
                    </span>
                    <span className="max-w-[100px] truncate">{user?.username}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="px-3 py-1.5 rounded-lg text-sm transition-colors hover:opacity-80"
                    style={{ color: 'var(--bb-text-3)' }}
                  >
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    className="px-3 py-1.5 rounded-lg text-sm font-medium transition-colors hover:opacity-80"
                    style={{ color: 'var(--bb-text-2)' }}
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    href="/auth/register"
                    className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ background: 'var(--bb-primary)', color: '#fff' }}
                  >
                    {t('nav.register')}
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-1.5 rounded-lg ml-1"
              style={{ color: 'var(--bb-text-2)' }}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Nav underline links — desktop */}
        <nav className="hidden md:flex items-center gap-1 -mb-px">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="px-3 py-2 text-sm font-medium border-b-2 transition-colors"
                style={{
                  color: active ? 'var(--bb-primary)' : 'var(--bb-text-2)',
                  borderBottomColor: active ? 'var(--bb-primary)' : 'transparent',
                }}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile expanded menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{ background: 'var(--bb-surface)', borderColor: 'var(--bb-border)' }}
        >
          <div className="px-4 py-3 space-y-1">
            {/* Mobile search */}
            <form
              onSubmit={handleSearch}
              className="flex rounded-xl overflow-hidden border mb-3"
              style={{ background: 'var(--bb-surface-2)', borderColor: 'var(--bb-border)' }}
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('home.searchPlaceholder')}
                className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:opacity-50"
                style={{ color: 'var(--bb-text)' }}
              />
              <button type="submit" className="px-4" style={{ color: 'var(--bb-text-3)' }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" strokeWidth="2" />
                  <path strokeWidth="2" strokeLinecap="round" d="M21 21l-4.35-4.35" />
                </svg>
              </button>
            </form>

            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium rounded-lg"
                style={{ color: pathname === href ? 'var(--bb-primary)' : 'var(--bb-text-2)' }}
              >
                {label}
              </Link>
            ))}

            <div className="pt-2 border-t" style={{ borderColor: 'var(--bb-border)' }}>
              {isAuthenticated ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium rounded-lg"
                    style={{ color: 'var(--bb-text-2)' }}
                  >
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: 'var(--bb-primary)', color: '#fff' }}
                    >
                      {user?.username?.[0]?.toUpperCase() ?? 'U'}
                    </span>
                    {user?.username}
                  </Link>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); }}
                    className="block w-full text-left px-3 py-2.5 text-sm rounded-lg mt-1"
                    style={{ color: 'var(--bb-text-3)' }}
                  >
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <div className="flex gap-2 px-3">
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center px-4 py-2 rounded-lg text-sm font-medium border"
                    style={{ color: 'var(--bb-text-2)', borderColor: 'var(--bb-border)' }}
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    href="/auth/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center px-4 py-2 rounded-lg text-sm font-semibold"
                    style={{ background: 'var(--bb-primary)', color: '#fff' }}
                  >
                    {t('nav.register')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
