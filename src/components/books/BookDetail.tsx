'use client';

import Image from 'next/image';
import { Book } from '@/types/book';

interface BookDetailProps {
  book: Book;
  avgRating: number;
  reviewCount: number;
  ratingBreakdown?: Record<number, number>;
}

function StarFull({ filled }: { filled: boolean }) {
  return (
    <svg
      className="w-5 h-5"
      fill={filled ? 'var(--bb-amber-star)' : 'none'}
      stroke={filled ? 'var(--bb-amber-star)' : 'var(--bb-text-3)'}
      viewBox="0 0 24 24"
    >
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        strokeWidth="1.5" />
    </svg>
  );
}

export function BookDetail({ book, avgRating, reviewCount, ratingBreakdown = {} }: BookDetailProps) {
  const total = Object.values(ratingBreakdown).reduce((a, b) => a + b, 0) || 1;

  return (
    <section
      className="rounded-2xl overflow-hidden"
      style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}
    >
      <div className="flex flex-col sm:flex-row gap-0">
        {/* Cover */}
        <div
          className="relative sm:w-52 w-full shrink-0 overflow-hidden"
          style={{ background: 'var(--bb-surface-2)', aspectRatio: '2/3' }}
        >
          {book.coverUrl ? (
            <Image
              src={book.coverUrl}
              alt={`Capa de ${book.title}`}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 100vw, 208px"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-3 p-6">
              <svg className="w-20 h-20 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                style={{ color: 'var(--bb-text-3)' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.8}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="text-sm text-center font-medium line-clamp-3" style={{ color: 'var(--bb-text-3)' }}>
                {book.title}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 p-6 flex flex-col gap-4">
          {/* Badge */}
          {book.category && (
            <span
              className="self-start text-xs font-semibold px-2.5 py-0.5 rounded-full"
              style={{ background: 'var(--bb-amber-light)', color: 'var(--bb-primary)' }}
            >
              {book.category}
            </span>
          )}

          <h1 className="text-3xl font-extrabold leading-tight" style={{ color: 'var(--bb-text)' }}>
            {book.title}
          </h1>
          <p className="text-base" style={{ color: 'var(--bb-text-2)' }}>
            por <span className="font-semibold">{book.author}</span>
          </p>

          {/* Stars + score */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <StarFull key={s} filled={s <= Math.round(avgRating)} />
              ))}
            </div>
            <span className="text-2xl font-bold ml-1" style={{ color: 'var(--bb-amber-star)' }}>
              {avgRating > 0 ? avgRating.toFixed(1) : '—'}
            </span>
            <span className="text-sm" style={{ color: 'var(--bb-text-3)' }}>
              ({reviewCount} {reviewCount === 1 ? 'avaliação' : 'avaliações'})
            </span>
          </div>

          {/* Rating breakdown bars — Goodreads style */}
          {reviewCount > 0 && (
            <div className="flex flex-col gap-1.5">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = ratingBreakdown[star] ?? 0;
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={star} className="flex items-center gap-2 text-xs" style={{ color: 'var(--bb-text-3)' }}>
                    <span className="w-4 text-right">{star}</span>
                    <svg className="w-3 h-3" fill="var(--bb-amber-star)" viewBox="0 0 24 24">
                      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                    </svg>
                    <div className="rating-bar flex-1" style={{ maxWidth: 160 }}>
                      <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-8">{pct}%</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Summary */}
          {book.summary && (
            <div className="pt-2 border-t" style={{ borderColor: 'var(--bb-border)' }}>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--bb-text-2)' }}>
                {book.summary}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
