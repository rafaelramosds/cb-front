'use client';

import { Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ResetPasswordSchema, ResetPasswordDto } from '@/lib/validators';
import { useResetPassword } from '@/hooks/useAuth';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { useI18n } from '@/i18n';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');
  const mutation = useResetPassword();
  const { t } = useI18n();

  useEffect(() => {
    if (!token) router.replace('/auth/forgot-password');
  }, [token, router]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordDto>({ resolver: zodResolver(ResetPasswordSchema) });

  async function onSubmit(data: ResetPasswordDto) {
    await mutation.mutateAsync({ token: token!, newPassword: data.newPassword });
    setTimeout(() => router.push('/auth/login'), 3000);
  }

  if (!token) return null;

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl p-8 flex flex-col gap-6"
        style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--bb-text)' }}>
            {t('auth.resetPassword.title')}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--bb-text-2)' }}>
            {t('auth.resetPassword.subtitle')}
          </p>
        </div>

        {mutation.isSuccess ? (
          <div className="rounded-lg p-4 text-sm"
            style={{ background: 'var(--bb-success-bg)', border: '1px solid var(--bb-success)', color: 'var(--bb-success)' }}>
            {t('auth.resetPassword.success')}
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="newPassword" className="text-sm font-medium" style={{ color: 'var(--bb-text-2)' }}>
                {t('auth.resetPassword.newPassword')}
              </label>
              <input
                id="newPassword"
                type="password"
                {...register('newPassword')}
                className="rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                style={{ background: 'var(--bb-surface-2)', border: '1px solid var(--bb-border)', color: 'var(--bb-text)' }}
                placeholder={t('auth.resetPassword.passwordHint')}
              />
              {errors.newPassword && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.newPassword.message}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="confirmPassword" className="text-sm font-medium" style={{ color: 'var(--bb-text-2)' }}>
                {t('auth.resetPassword.confirmPassword')}
              </label>
              <input
                id="confirmPassword"
                type="password"
                {...register('confirmPassword')}
                className="rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                style={{ background: 'var(--bb-surface-2)', border: '1px solid var(--bb-border)', color: 'var(--bb-text)' }}
                placeholder={t('auth.resetPassword.repeatHint')}
              />
              {errors.confirmPassword && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.confirmPassword.message}</p>}
            </div>

            {mutation.isError && (
              <p className="text-xs px-3 py-2 rounded-lg" style={{ background: 'var(--bb-surface-2)', color: 'var(--bb-error)' }}>
                {t('auth.resetPassword.tokenError')}{' '}
                <Link href="/auth/forgot-password" className="hover:underline" style={{ color: 'var(--bb-primary)' }}>
                  {t('auth.resetPassword.requestNew')}
                </Link>
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || mutation.isPending}
              className="mt-1 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: 'var(--bb-primary)', color: '#fff' }}
            >
              {mutation.isPending ? t('auth.resetPassword.submitting') : t('auth.resetPassword.submit')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}
