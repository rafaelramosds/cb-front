'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ReviewSchema, ReviewDto } from '@/lib/validators';
import { StarRating } from './StarRating';
import { useCreateReview, useUpdateReview } from '@/hooks/useReviews';
import { useI18n } from '@/i18n';

interface ReviewFormProps {
  bookId: string;
  reviewId?: string;
  initialValues?: { rating: number; comment: string };
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function ReviewForm({ bookId, reviewId, initialValues, onSuccess, onCancel }: ReviewFormProps) {
  const isEdit = !!reviewId;
  const createReview = useCreateReview(bookId);
  const updateReview = useUpdateReview(bookId, reviewId ?? '');
  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewDto>({
    resolver: zodResolver(ReviewSchema),
    defaultValues: initialValues ?? { rating: 0, comment: '' },
  });

  async function onSubmit(data: ReviewDto) {
    if (isEdit) {
      await updateReview.mutateAsync(data);
    } else {
      await createReview.mutateAsync(data);
      reset();
    }
    onSuccess?.();
  }

  const mutation = isEdit ? updateReview : createReview;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl p-4 flex flex-col gap-4"
      style={{ background: 'var(--bb-surface-2)', border: '1px solid var(--bb-border)' }}
    >
      <h3 className="font-semibold text-sm" style={{ color: 'var(--bb-text)' }}>
        {isEdit ? t('review.editReview') : t('review.leaveReview')}
      </h3>

      <div className="flex flex-col gap-1">
        <label className="text-sm" style={{ color: 'var(--bb-text-2)' }}>{t('review.rating')}</label>
        <Controller
          control={control}
          name="rating"
          render={({ field }) => (
            <StarRating value={field.value} onChange={field.onChange} size="lg" />
          )}
        />
        {errors.rating && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.rating.message}</p>}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="comment" className="text-sm" style={{ color: 'var(--bb-text-2)' }}>{t('review.comment')}</label>
        <textarea
          id="comment"
          {...register('comment')}
          rows={3}
          placeholder={t('review.commentPlaceholder')}
          className="rounded-lg p-2.5 text-sm resize-none focus:outline-none"
          style={{
            background: 'var(--bb-surface)',
            border: '1px solid var(--bb-border)',
            color: 'var(--bb-text)',
            outline: 'none',
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--bb-primary)')}
          onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--bb-border)')}
        />
        {errors.comment && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.comment.message}</p>}
      </div>

      {mutation.isError && (
        <p className="text-xs" style={{ color: 'var(--bb-error)' }}>
          {(mutation.error as { message?: string })?.message ?? t('review.saveError')}
        </p>
      )}

      <div className="flex gap-2 items-center">
        <button
          type="submit"
          disabled={isSubmitting || mutation.isPending}
          className="text-sm font-semibold px-5 py-2 rounded-lg transition-colors disabled:opacity-50"
          style={{ background: 'var(--bb-primary)', color: 'var(--bb-primary-text)' }}
          onMouseOver={(e) => (e.currentTarget.style.background = 'var(--bb-primary-hover)')}
          onMouseOut={(e) => (e.currentTarget.style.background = 'var(--bb-primary)')}
        >
          {mutation.isPending ? t('review.saving') : isEdit ? t('review.save') : t('review.submit')}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-sm px-3 py-2 rounded-lg transition-colors"
            style={{ color: 'var(--bb-text-3)' }}
            onMouseOver={(e) => (e.currentTarget.style.color = 'var(--bb-text)')}
            onMouseOut={(e) => (e.currentTarget.style.color = 'var(--bb-text-3)')}
          >
            {t('review.cancel')}
          </button>
        )}
      </div>
    </form>
  );
}
