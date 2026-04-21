'use client';

import { use } from 'react';
import { useBook } from '@/hooks/useBook';
import { useReviews } from '@/hooks/useReviews';
import { BookDetail } from '@/components/books/BookDetail';
import { ReviewList } from '@/components/reviews/ReviewList';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { useAuthStore } from '@/store/auth.store';
import Link from 'next/link';
import { useI18n } from '@/i18n';

interface Props {
  params: Promise<{ id: string }>;
}

export default function BookPage({ params }: Props) {
  const { id } = use(params);
  const { data: book, isLoading: loadingBook } = useBook(id);
  const { data: reviews = [], isLoading: loadingReviews } = useReviews(id);
  const { isAuthenticated } = useAuthStore();
  const { t } = useI18n();

  const avgRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const ratingBreakdown = reviews.reduce<Record<number, number>>((acc, r) => {
    acc[r.rating] = (acc[r.rating] ?? 0) + 1;
    return acc;
  }, {});

  if (loadingBook) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="h-48 rounded-xl animate-pulse" style={{ background: 'var(--bb-surface-2)' }} />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <p style={{ color: 'var(--bb-text-3)' }}>{t('book.notFound')}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
      <BookDetail book={book} avgRating={avgRating} reviewCount={reviews.length} ratingBreakdown={ratingBreakdown} />

      <section>
        <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--bb-text)' }}>{t('book.reviews')}</h2>

        {isAuthenticated ? (
          <div className="mb-6">
            <ReviewForm bookId={id} />
          </div>
        ) : (
          <p className="text-sm mb-6" style={{ color: 'var(--bb-text-3)' }}>
            <Link href="/auth/login" className="font-medium hover:underline" style={{ color: 'var(--bb-primary)' }}>
              {t('book.loginLink')}
            </Link>{' '}
            {t('book.loginToReview')}
          </p>
        )}

        {loadingReviews ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 rounded-xl animate-pulse" style={{ background: 'var(--bb-surface-2)' }} />
            ))}
          </div>
        ) : (
          <ReviewList reviews={reviews} bookId={id} />
        )}
      </section>
    </div>
  );
}
