'use client';

import { Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema, LoginDto } from '@/lib/validators';
import { useLogin } from '@/hooks/useAuth';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { useI18n } from '@/i18n';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useLogin();
  const { t } = useI18n();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({ resolver: zodResolver(LoginSchema) });

  async function onSubmit(data: LoginDto) {
    await login.mutateAsync(data);
    const redirect = searchParams.get('redirect') ?? '/';
    router.push(redirect);
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12"
      style={{ background: 'var(--bb-bg)' }}>
      <div className="w-full max-w-md flex flex-col gap-6">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Logo size="md" showTagline />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--bb-text)' }}>
            {t('auth.login.title')}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--bb-text-3)' }}>
            {t('auth.login.subtitle')}
          </p>
        </div>

        <div className="rounded-2xl p-8 flex flex-col gap-5"
          style={{ background: 'var(--bb-surface)', border: '1px solid var(--bb-border)', boxShadow: 'var(--bb-shadow)' }}>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-sm font-medium" style={{ color: 'var(--bb-text-2)' }}>
                {t('auth.login.email')}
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

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium" style={{ color: 'var(--bb-text-2)' }}>
                  {t('auth.login.password')}
                </label>
                <Link href="/auth/forgot-password" className="text-xs hover:underline" style={{ color: 'var(--bb-primary)' }}>
                  {t('auth.login.forgotPassword')}
                </Link>
              </div>
              <input
                id="password"
                type="password"
                {...register('password')}
                className="rounded-xl px-4 py-2.5 text-sm outline-none transition-colors"
                style={{ background: 'var(--bb-surface-2)', border: '1px solid var(--bb-border)', color: 'var(--bb-text)' }}
                placeholder="••••••••"
              />
              {errors.password && <p className="text-xs" style={{ color: 'var(--bb-error)' }}>{errors.password.message}</p>}
            </div>

            {login.isError && (
              <p className="text-xs px-3 py-2 rounded-lg" style={{ background: 'var(--bb-surface-2)', color: 'var(--bb-error)' }}>
                {(login.error as { message?: string })?.message ?? t('auth.login.error')}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || login.isPending}
              className="mt-1 py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: 'var(--bb-primary)', color: '#fff' }}
            >
              {login.isPending ? t('auth.login.submitting') : t('auth.login.submit')}
            </button>
          </form>

          <p className="text-sm text-center" style={{ color: 'var(--bb-text-3)' }}>
            {t('auth.login.noAccount')}{' '}
            <Link href="/auth/register" className="font-semibold hover:underline" style={{ color: 'var(--bb-primary)' }}>
              {t('auth.login.register')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
