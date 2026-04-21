'use client';

import Link from 'next/link';
import { useBooks } from '@/hooks/useBooks';
import { BookCard } from '@/components/books/BookCard';
import { useI18n } from '@/i18n';
import { useAuthStore } from '@/store/auth.store';

const FEATURE_ICONS = [
  (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        strokeWidth="1.5" />
    </svg>
  ),
  (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
        d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" />
    </svg>
  ),
  (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
        d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
];

function FeaturedBooks() {
  const { data, isLoading } = useBooks({ limit: 5, page: 1 });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden animate-pulse"
            style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)' }}>
            <div className="aspect-[2/3]" style={{ background: 'var(--bb-surface-2)' }} />
            <div className="p-3 space-y-2">
              <div className="h-3 rounded" style={{ background: 'var(--bb-surface-2)', width: '80%' }} />
              <div className="h-3 rounded" style={{ background: 'var(--bb-surface-2)', width: '55%' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!data?.data?.length) return null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {data.data.slice(0, 5).map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default function HomePage() {
  const { t } = useI18n();
  const { isAuthenticated } = useAuthStore();

  const features = [
    { key: 'feature1', icon: FEATURE_ICONS[0] },
    { key: 'feature2', icon: FEATURE_ICONS[1] },
    { key: 'feature3', icon: FEATURE_ICONS[2] },
  ];

  return (
    <div className="min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden py-20 px-4"
        style={{ background: 'linear-gradient(135deg, var(--bb-hero-from) 0%, var(--bb-hero-to) 100%)' }}
      >
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-5 px-3 py-1 rounded-full"
            style={{ background: 'var(--bb-amber-light)', color: 'var(--bb-primary)' }}
          >
            {t('home.heroTagline')}
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold mb-5 leading-tight" style={{ color: 'var(--bb-text)' }}>
            {t('home.heroTitle')}
          </h1>
          <p className="text-lg mb-10 max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--bb-text-2)' }}>
            {t('home.heroSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/books"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl text-base font-semibold transition-colors"
              style={{ background: 'var(--bb-primary)', color: 'var(--bb-primary-text)' }}
              onMouseOver={(e) => (e.currentTarget.style.background = 'var(--bb-primary-hover)')}
              onMouseOut={(e) => (e.currentTarget.style.background = 'var(--bb-primary)')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              {t('home.ctaExplore')}
            </Link>
            {!isAuthenticated && (
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl text-base font-semibold border transition-colors"
                style={{ color: 'var(--bb-text-2)', borderColor: 'var(--bb-border)', background: 'var(--bb-surface)' }}
              >
                {t('home.ctaRegister')}
              </Link>
            )}
          </div>
        </div>
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 -translate-y-1/3 translate-x-1/4"
          style={{ background: 'var(--bb-primary)' }} />
        <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full opacity-10 translate-y-1/3 -translate-x-1/4"
          style={{ background: 'var(--bb-amber-star)' }} />
      </div>

      {/* ── Features ────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.key}
              className="flex flex-col items-start gap-3 p-6 rounded-2xl"
              style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}
            >
              <span style={{ color: 'var(--bb-primary)' }}>{f.icon}</span>
              <h3 className="font-bold text-base" style={{ color: 'var(--bb-text)' }}>{t(`home.${f.key}Title`)}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--bb-text-2)' }}>{t(`home.${f.key}Desc`)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Featured books ──────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ color: 'var(--bb-text)' }}>
            {t('home.recentlyAdded')}
          </h2>
          <Link
            href="/books"
            className="text-sm font-medium flex items-center gap-1 transition-opacity hover:opacity-70"
            style={{ color: 'var(--bb-primary)' }}
          >
            {t('home.seeAll')}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeWidth="2" strokeLinecap="round" d="M9 18l6-6-6-6" />
            </svg>
          </Link>
        </div>
        <FeaturedBooks />
      </div>
    </div>
  );
}
