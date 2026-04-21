'use client';

import { Review } from '@/types/review';
import { ReviewCard } from './ReviewCard';
import { useDeleteReview, useUpdateReview } from '@/hooks/useReviews';
import { useState } from 'react';
import { ReviewForm } from './ReviewForm';
import { useI18n } from '@/i18n';

interface ReviewListProps {
  reviews: Review[];
  bookId: string;
}

export function ReviewList({ reviews, bookId }: ReviewListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const deleteReview = useDeleteReview(bookId);
  const { t } = useI18n();

  if (reviews.length === 0) {
    return <p className="text-sm py-4" style={{ color: 'var(--bb-text-3)' }}>{t('review.noReviews')}</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      {reviews.map((review) => (
        <div key={review.id}>
          {editingId === review.id ? (
            <ReviewForm
              bookId={bookId}
              initialValues={{ rating: review.rating, comment: review.comment }}
              reviewId={review.id}
              onSuccess={() => setEditingId(null)}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <ReviewCard
              review={review}
              onEdit={() => setEditingId(review.id)}
              onDelete={() => {
                if (confirm(t('review.deleteConfirm'))) {
                  deleteReview.mutate(review.id);
                }
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
