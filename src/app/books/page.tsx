'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useBooks } from '@/hooks/useBooks';
import { BookCard } from '@/components/books/BookCard';
import { useI18n } from '@/i18n';

const CATEGORIES = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Technology', 'Romance', 'Fantasy', 'Biography'];

function BooksSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
      {Array.from({ length: 10 }).map((_, i) => (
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

function BooksContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { t } = useI18n();

  const q = searchParams.get('q') ?? searchParams.get('search') ?? undefined;
  const category = searchParams.get('category') ?? undefined;
  const page = Number(searchParams.get('page') ?? '1');

  const { data, isLoading, isError } = useBooks({ search: q, category, page, limit: 20 });

  function setParam(key: string, value: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null) params.delete(key);
    else params.set(key, value);
    params.delete('page');
    router.push(`/books?${params.toString()}`);
  }

  function goToPage(p: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(p));
    router.push(`/books?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Search + filters */}
      <div className="flex flex-col gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            setParam('q', (fd.get('q') as string) || null);
          }}
          className="flex rounded-2xl overflow-hidden border focus-within:border-amber-400 transition-colors"
          style={{ background: 'var(--bb-surface)', borderColor: 'var(--bb-border)' }}
        >
          <input
            name="q"
            defaultValue={q ?? ''}
            placeholder={t('home.searchPlaceholder')}
            className="flex-1 bg-transparent px-5 py-3.5 outline-none text-sm placeholder:opacity-50"
            style={{ color: 'var(--bb-text)' }}
          />
          <button
            type="submit"
            className="px-5 text-sm font-semibold transition-opacity hover:opacity-80"
            style={{ background: 'var(--bb-primary)', color: '#fff' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" strokeWidth="2" />
              <path strokeWidth="2" strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
          </button>
        </form>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setParam('category', null)}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              background: !category ? 'var(--bb-primary)' : 'var(--bb-surface-2)',
              color: !category ? '#fff' : 'var(--bb-text-2)',
              border: '1px solid ' + (!category ? 'var(--bb-primary)' : 'var(--bb-border)'),
            }}
          >
            {t('home.allCategories')}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setParam('category', category === cat ? null : cat)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: category === cat ? 'var(--bb-primary)' : 'var(--bb-surface-2)',
                color: category === cat ? '#fff' : 'var(--bb-text-2)',
                border: '1px solid ' + (category === cat ? 'var(--bb-primary)' : 'var(--bb-border)'),
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {data && (
        <p className="text-sm" style={{ color: 'var(--bb-text-3)' }}>
          {data.meta.total} {t('home.booksFound')}
          {q && <span> {t('home.forQuery')} &ldquo;{q}&rdquo;</span>}
        </p>
      )}

      {isLoading && <BooksSkeleton />}

      {isError && (
        <div className="text-center py-12" style={{ color: 'var(--bb-text-3)' }}>
          <p className="text-lg font-medium">{t('home.loadError')}</p>
          <p className="text-sm mt-1">{t('home.loadErrorDesc')}</p>
        </div>
      )}

      {data && data.data.length === 0 && (
        <div className="text-center py-16" style={{ color: 'var(--bb-text-3)' }}>
          <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <p className="text-lg font-semibold">{t('home.noBooks')}</p>
          <p className="text-sm mt-1">{t('home.noBooksDesc')}</p>
        </div>
      )}

      {data && data.data.length > 0 && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {data.data.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {data.meta.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={page <= 1}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-30 hover:opacity-80"
                style={{ border: '1px solid var(--bb-border)', color: 'var(--bb-text-2)' }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" d="M15 18l-6-6 6-6" />
                </svg>
                {t('pagination.prev')}
              </button>
              <span className="text-sm px-3 py-2 rounded-xl font-medium"
                style={{ background: 'var(--bb-amber-light)', color: 'var(--bb-primary)' }}>
                {page} / {data.meta.totalPages}
              </span>
              <button
                onClick={() => goToPage(page + 1)}
                disabled={page >= data.meta.totalPages}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-30 hover:opacity-80"
                style={{ border: '1px solid var(--bb-border)', color: 'var(--bb-text-2)' }}
              >
                {t('pagination.next')}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function BooksPage() {
  const { t } = useI18n();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-bold mb-6" style={{ color: 'var(--bb-text)' }}>
        {t('nav.books')}
      </h1>
      <Suspense>
        <BooksContent />
      </Suspense>
    </div>
  );
}
