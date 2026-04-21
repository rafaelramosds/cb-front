import Image from 'next/image';
import Link from 'next/link';
import { Book } from '@/types/book';

interface BookCardProps {
  book: Book;
  avgRating?: number;
  reviewCount?: number;
}

function StarDisplay({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className="w-3.5 h-3.5"
          fill={star <= Math.round(value) ? 'var(--bb-amber-star)' : 'none'}
          stroke={star <= Math.round(value) ? 'var(--bb-amber-star)' : 'var(--bb-text-3)'}
          viewBox="0 0 24 24"
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" strokeWidth="1.5" />
        </svg>
      ))}
    </div>
  );
}

export function BookCard({ book, avgRating = 0, reviewCount = 0 }: BookCardProps) {
  const hasRating = reviewCount > 0;

  return (
    <Link
      href={`/books/${book.id}`}
      className="group flex flex-col rounded-2xl overflow-hidden transition-all duration-200"
      style={{
        background: 'var(--bb-surface)',
        border: '1px solid var(--bb-border)',
        boxShadow: 'var(--bb-shadow)',
      }}
    >
      {/* Cover */}
      <div className="relative aspect-[2/3] bg-gradient-to-b overflow-hidden"
        style={{ background: 'var(--bb-surface-2)' }}>
        {book.coverUrl ? (
          <Image
            src={book.coverUrl}
            alt={`Capa: ${book.title}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-2 p-4">
            <svg className="w-12 h-12 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              style={{ color: 'var(--bb-text-3)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span className="text-xs text-center font-medium line-clamp-3"
              style={{ color: 'var(--bb-text-3)' }}>{book.title}</span>
          </div>
        )}
        {/* Category badge */}
        {book.category && (
          <span
            className="absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: 'var(--bb-amber-light)', color: 'var(--bb-primary)' }}
          >
            {book.category}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1">
        <h3
          className="text-sm font-semibold line-clamp-2 leading-snug transition-colors group-hover:opacity-80"
          style={{ color: 'var(--bb-text)' }}
        >
          {book.title}
        </h3>
        <p className="text-xs truncate" style={{ color: 'var(--bb-text-3)' }}>
          {book.author}
        </p>

        <div className="mt-2 flex items-center gap-1.5">
          <StarDisplay value={avgRating} />
          {hasRating ? (
            <span className="text-xs font-semibold" style={{ color: 'var(--bb-amber-star)' }}>
              {avgRating.toFixed(1)}
            </span>
          ) : null}
          <span className="text-xs" style={{ color: 'var(--bb-text-3)' }}>
            {hasRating ? `(${reviewCount})` : 'Sem avaliações'}
          </span>
        </div>
      </div>
    </Link>
  );
}
