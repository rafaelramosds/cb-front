'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ForgotPasswordSchema, ForgotPasswordDto } from '@/lib/validators';
import { useForgotPassword } from '@/hooks/useAuth';
import Link from 'next/link';
import { useI18n } from '@/i18n';

export default function ForgotPasswordPage() {
  const mutation = useForgotPassword();
  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordDto>({ resolver: zodResolver(ForgotPasswordSchema) });

  async function onSubmit(data: ForgotPasswordDto) {
    await mutation.mutateAsync(data);
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl p-8 flex flex-col gap-6"
        style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}>
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--bb-text)' }}>
            {t('auth.forgotPassword.title')}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--bb-text-2)' }}>
            {t('auth.forgotPassword.subtitle')}
          </p>
        </div>

        {mutation.isSuccess ? (
          <div className="rounded-lg p-4 text-sm"
            style={{ background: 'var(--bb-success-bg)', border: '1px solid var(--bb-success)', color: 'var(--bb-success)' }}>
            {t('auth.forgotPassword.success')}
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium" style={{ color: 'var(--bb-text-2)' }}>
                {t('auth.forgotPassword.email')}
              </label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className="rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                style={{ background: 'var(--bb-surface-2)', border: '1px solid var(--bb-border)', color: 'var(--bb-text)' }}
                placeholder="seu@email.com"
              />
              {errors.email && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.email.message}</p>}
            </div>

            {mutation.isError && (
              <p className="text-xs px-3 py-2 rounded-lg" style={{ background: 'var(--bb-surface-2)', color: 'var(--bb-error)' }}>
                {t('auth.forgotPassword.error')}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || mutation.isPending}
              className="mt-1 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: 'var(--bb-primary)', color: '#fff' }}
            >
              {mutation.isPending ? t('auth.forgotPassword.submitting') : t('auth.forgotPassword.submit')}
            </button>
          </form>
        )}

        <p className="text-sm text-center" style={{ color: 'var(--bb-text-3)' }}>
          {t('auth.forgotPassword.rememberedPassword')}{' '}
          <Link href="/auth/login" className="font-medium hover:underline" style={{ color: 'var(--bb-primary)' }}>
            {t('auth.forgotPassword.login')}
          </Link>
        </p>
      </div>
    </div>
  );
}
