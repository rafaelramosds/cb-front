'use client';

import Image from 'next/image';
import { Review } from '@/types/review';
import { StarRating } from './StarRating';
import { useAuthStore } from '@/store/auth.store';
import { useI18n } from '@/i18n';
import { formatDistanceToNow } from 'date-fns';
import { ptBR, enUS, es } from 'date-fns/locale';

const DATE_LOCALES = { pt: ptBR, en: enUS, es };

interface ReviewCardProps {
  review: Review;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function ReviewCard({ review, onEdit, onDelete }: ReviewCardProps) {
  const { user } = useAuthStore();
  const { t, locale } = useI18n();
  const isOwner = user?.id === review.user.id;
  const dateLocale = DATE_LOCALES[locale as keyof typeof DATE_LOCALES] ?? ptBR;

  return (
    <article
      className="rounded-xl p-4 flex flex-col gap-3"
      style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)' }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3">
          <div
            className="relative w-9 h-9 rounded-full overflow-hidden shrink-0 flex items-center justify-center"
            style={{ background: 'var(--bb-surface-2)' }}
          >
            {review.user.avatarUrl ? (
              <Image src={review.user.avatarUrl} alt={review.user.username} fill className="object-cover" sizes="36px" />
            ) : (
              <span className="text-sm font-bold" style={{ color: 'var(--bb-primary)' }}>
                {review.user.username[0].toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <p className="text-sm font-medium" style={{ color: 'var(--bb-text)' }}>
              {review.user.username}
            </p>
            <p className="text-xs" style={{ color: 'var(--bb-text-3)' }}>
              {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true, locale: dateLocale })}
            </p>
          </div>
        </div>
        <StarRating value={review.rating} readonly size="sm" />
      </div>

      <p className="text-sm leading-relaxed" style={{ color: 'var(--bb-text-2)' }}>
        {review.comment}
      </p>

      {isOwner && (
        <div className="flex gap-3 pt-1">
          {onEdit && (
            <button
              onClick={onEdit}
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--bb-primary)' }}
            >
              {t('review.edit')}
            </button>
          )}
          {onDelete && (
            <button
              onClick={onDelete}
              className="text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: 'var(--bb-error)' }}
            >
              {t('review.delete')}
            </button>
          )}
        </div>
      )}
    </article>
  );
}
