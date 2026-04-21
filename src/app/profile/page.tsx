'use client';

import { useMe, useMyReviews, useUpdateProfile } from '@/hooks/useAuth';
import { useDeleteReview } from '@/hooks/useReviews';
import { useAuthStore } from '@/store/auth.store';
import { StarRating } from '@/components/reviews/StarRating';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UpdateProfileSchema, UpdateProfileDto } from '@/lib/validators';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Image from 'next/image';
import { useState } from 'react';
import { useI18n } from '@/i18n';
import Link from 'next/link';
import { MyReview } from '@/types/review';

export default function ProfilePage() {
  const { data: user } = useMe();
  const { data: reviews = [], isLoading } = useMyReviews();
  const { logout } = useAuthStore();
  const updateProfile = useUpdateProfile();
  const [editingProfile, setEditingProfile] = useState(false);
  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateProfileDto>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: { username: user?.username, avatarUrl: user?.avatarUrl ?? '' },
  });

  async function onSaveProfile(data: UpdateProfileDto) {
    await updateProfile.mutateAsync(data);
    setEditingProfile(false);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
      {/* Profile card */}
      <section
        className="rounded-2xl p-6 flex flex-col sm:flex-row items-start gap-5"
        style={{
          background: 'var(--bb-surface)',
          border: '1px solid var(--bb-border)',
          boxShadow: 'var(--bb-shadow)',
        }}
      >
        {/* Avatar */}
        <div
          className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 flex items-center justify-center"
          style={{ background: 'var(--bb-primary-muted, color-mix(in srgb, var(--bb-primary) 15%, transparent))' }}
        >
          {user?.avatarUrl ? (
            <Image src={user.avatarUrl} alt={user.username} fill className="object-cover" sizes="64px" />
          ) : (
            <span className="text-xl font-bold" style={{ color: 'var(--bb-primary)' }}>
              {user?.username?.[0]?.toUpperCase()}
            </span>
          )}
        </div>

        <div className="flex-1">
          {editingProfile ? (
            <form onSubmit={handleSubmit(onSaveProfile)} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: 'var(--bb-text-3)' }}>
                  {t('profile.username')}
                </label>
                <input
                  {...register('username')}
                  className="rounded-xl px-3 py-2 text-sm outline-none transition-colors"
                  style={{
                    background: 'var(--bb-surface-2)',
                    border: '1px solid var(--bb-border)',
                    color: 'var(--bb-text)',
                  }}
                />
                {errors.username && (
                  <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.username.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium" style={{ color: 'var(--bb-text-3)' }}>
                  {t('profile.avatarUrl')}
                </label>
                <input
                  {...register('avatarUrl')}
                  placeholder={t('profile.avatarPlaceholder')}
                  className="rounded-xl px-3 py-2 text-sm outline-none transition-colors"
                  style={{
                    background: 'var(--bb-surface-2)',
                    border: '1px solid var(--bb-border)',
                    color: 'var(--bb-text)',
                  }}
                />
                {errors.avatarUrl && (
                  <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.avatarUrl.message}</p>
                )}
              </div>

              <div className="flex gap-2 mt-1">
                <button
                  type="submit"
                  disabled={updateProfile.isPending}
                  className="text-sm font-semibold px-4 py-1.5 rounded-lg transition-opacity hover:opacity-90 disabled:opacity-50"
                  style={{ background: 'var(--bb-primary)', color: '#fff' }}
                >
                  {t('profile.saveProfile')}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="text-sm px-3 py-1.5 rounded-lg transition-colors"
                  style={{ color: 'var(--bb-text-3)' }}
                >
                  {t('profile.cancel')}
                </button>
              </div>
            </form>
          ) : (
            <>
              <h2 className="text-lg font-bold" style={{ color: 'var(--bb-text)' }}>{user?.username}</h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--bb-text-3)' }}>{user?.email}</p>
              <button
                onClick={() => setEditingProfile(true)}
                className="text-xs mt-2 hover:underline"
                style={{ color: 'var(--bb-primary)' }}
              >
                {t('profile.editProfile')}
              </button>
            </>
          )}
        </div>

        <button
          onClick={logout}
          className="text-sm font-medium hover:opacity-80 transition-opacity"
          style={{ color: 'var(--bb-error)' }}
        >
          {t('profile.logout')}
        </button>
      </section>

      {/* Reviews */}
      <section>
        <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--bb-text)' }}>
          {t('profile.myReviews')}
        </h2>

        {isLoading && (
          <div className="h-24 rounded-xl animate-pulse" style={{ background: 'var(--bb-surface-2)' }} />
        )}

        {!isLoading && reviews.length === 0 && (
          <p className="text-sm" style={{ color: 'var(--bb-text-3)' }}>
            {t('profile.noReviews')}
          </p>
        )}

        <div className="flex flex-col gap-4">
          {reviews.map((review) => (
            <ProfileReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProfileReviewCard({ review }: { review: MyReview }) {
  const deleteReview = useDeleteReview(review.bookId);

  return (
    <article
      className="rounded-xl p-4 flex flex-col gap-2"
      style={{
        background: 'var(--bb-surface)',
        border: '1px solid var(--bb-border)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          {review.book && (
            <Link
              href={`/books/${review.bookId}`}
              className="text-sm font-semibold hover:underline"
              style={{ color: 'var(--bb-text)' }}
            >
              {review.book.title}
            </Link>
          )}
          <StarRating value={review.rating} readonly size="sm" />
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs" style={{ color: 'var(--bb-text-3)' }}>
            {formatDistanceToNow(new Date(review.createdAt), { addSuffix: true, locale: ptBR })}
          </span>
          <button
            onClick={() => deleteReview.mutate(review.id)}
            disabled={deleteReview.isPending}
            className="text-xs hover:opacity-80 transition-opacity disabled:opacity-40"
            style={{ color: 'var(--bb-error)' }}
          >
            ✕
          </button>
        </div>
      </div>
      <p className="text-sm" style={{ color: 'var(--bb-text-2)' }}>{review.comment}</p>
    </article>
  );
}
